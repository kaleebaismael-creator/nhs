import { contactEnquiryCategories } from "@/lib/contact";

export type ContactEnquiry = {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  subject: string;
  message: string;
};

export type EnquiryValidation =
  | { valid: true; enquiry: ContactEnquiry }
  | { valid: false; spam: boolean; fieldErrors: Record<string, string> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function hasUnsafeControls(value: string) {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
}

export function validateContactEnquiry(value: unknown): EnquiryValidation {
  if (!isRecord(value)) {
    return {
      valid: false,
      spam: false,
      fieldErrors: { form: "Please submit a valid enquiry." },
    };
  }

  if (text(value.website)) {
    return { valid: false, spam: true, fieldErrors: {} };
  }

  const enquiry: ContactEnquiry = {
    fullName: text(value.fullName),
    email: text(value.email),
    phone: text(value.phone),
    category: text(value.category),
    subject: text(value.subject),
    message: text(value.message),
  };
  const fieldErrors: Record<string, string> = {};

  if (
    enquiry.fullName.length < 2 ||
    enquiry.fullName.length > 120 ||
    hasUnsafeControls(enquiry.fullName)
  ) {
    fieldErrors.fullName = "Enter a name between 2 and 120 characters.";
  }
  if (
    enquiry.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email) ||
    hasUnsafeControls(enquiry.email)
  ) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (
    enquiry.phone &&
    (enquiry.phone.length > 40 ||
      !/^[+0-9().\-\s]{7,40}$/.test(enquiry.phone))
  ) {
    fieldErrors.phone = "Enter a valid phone number or leave this field blank.";
  }
  if (
    !contactEnquiryCategories.some(
      (category) => category.value === enquiry.category,
    )
  ) {
    fieldErrors.category = "Choose an enquiry category.";
  }
  if (
    enquiry.subject.length < 2 ||
    enquiry.subject.length > 120 ||
    hasUnsafeControls(enquiry.subject)
  ) {
    fieldErrors.subject = "Enter a subject between 2 and 120 characters.";
  }
  if (
    enquiry.message.length < 10 ||
    enquiry.message.length > 5000 ||
    hasUnsafeControls(enquiry.message.replace(/[\n\t]/g, ""))
  ) {
    fieldErrors.message = "Enter a message between 10 and 5,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, spam: false, fieldErrors };
  }

  return { valid: true, enquiry };
}

export function getContactDeliveryConfig() {
  const endpoint = process.env.CONTACT_ENQUIRY_DELIVERY_URL;
  const token = process.env.CONTACT_ENQUIRY_DELIVERY_TOKEN;
  if (!endpoint || !token) return null;

  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return { url: url.toString(), token };
  } catch {
    return null;
  }
}

export async function deliverContactEnquiry(
  enquiry: ContactEnquiry,
  config: { url: string; token: string },
) {
  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "nyamata.contact-enquiry",
        enquiry,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    console.error("Contact enquiry delivery request failed.");
    return false;
  }
}
