import { createHash } from "node:crypto";
import {
  deliverContactEnquiry,
  getContactDeliveryConfig,
  validateContactEnquiry,
} from "@/lib/contact-enquiry";
import { checkContactRateLimit } from "@/lib/contact-rate-limit";

const maxRequestBytes = 12_000;

function jsonResponse(
  body: unknown,
  status = 200,
  additionalHeaders: Record<string, string> = {},
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...additionalHeaders,
    },
  });
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0].trim() ||
    request.headers.get("host");
  if (!origin || !host) return false;

  try {
    const originUrl = new URL(origin);
    const forwardedProtocol = request.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      .trim();
    const expectedProtocol =
      forwardedProtocol || (process.env.NODE_ENV === "development" ? "http" : "https");
    return (
      originUrl.host.toLowerCase() === host.toLowerCase() &&
      originUrl.protocol === `${expectedProtocol}:`
    );
  } catch {
    return false;
  }
}

function getClientKey(request: Request) {
  const address =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";
  return createHash("sha256").update(address).digest("hex");
}

async function readBoundedBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxRequestBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function GET(request: Request) {
  if (
    !request.headers.get("host") &&
    !request.headers.get("x-forwarded-host")
  ) {
    return jsonResponse(
      { error: { code: "missing_host", message: "The request could not be verified." } },
      400,
    );
  }
  return jsonResponse({ enabled: Boolean(getContactDeliveryConfig()) });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return jsonResponse(
      { error: { code: "unsupported_media_type", message: "Submit the enquiry as JSON." } },
      415,
    );
  }
  if (!isSameOrigin(request)) {
    return jsonResponse(
      { error: { code: "forbidden_origin", message: "This enquiry could not be accepted." } },
      403,
    );
  }

  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxRequestBytes) {
    return jsonResponse(
      { error: { code: "request_too_large", message: "The enquiry is too large." } },
      413,
    );
  }

  const body = await readBoundedBody(request);
  if (body === null) {
    return jsonResponse(
      { error: { code: "request_too_large", message: "The enquiry is too large." } },
      413,
    );
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return jsonResponse(
      { error: { code: "invalid_json", message: "Submit a valid enquiry." } },
      400,
    );
  }

  const validation = validateContactEnquiry(payload);
  if (!validation.valid) {
    if (validation.spam) {
      return jsonResponse(
        { error: { code: "invalid_submission", message: "This enquiry could not be accepted." } },
        400,
      );
    }
    return jsonResponse(
      {
        error: {
          code: "validation_failed",
          message: "Please review the highlighted fields.",
        },
        fieldErrors: validation.fieldErrors,
      },
      422,
    );
  }

  const rateLimit = checkContactRateLimit(getClientKey(request));
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        error: {
          code: "rate_limited",
          message: "Too many enquiries were submitted. Please try again later.",
        },
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  const deliveryConfig = getContactDeliveryConfig();
  if (!deliveryConfig) {
    return jsonResponse(
      {
        error: {
          code: "delivery_not_configured",
          message:
            "The enquiry service is not configured, so your message was not sent.",
        },
      },
      503,
    );
  }

  const delivered = await deliverContactEnquiry(validation.enquiry, deliveryConfig);
  if (!delivered) {
    return jsonResponse(
      {
        error: {
          code: "delivery_failed",
          message:
            "We couldn’t confirm delivery. Your enquiry was not marked as sent.",
        },
      },
      502,
    );
  }

  return jsonResponse({
    accepted: true,
    message: "Your enquiry was received by the school’s enquiry service.",
  });
}
