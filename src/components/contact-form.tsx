"use client";

import { useEffect, useState, type FormEvent } from "react";
import { contactEnquiryCategories } from "@/lib/contact";

type DeliveryStatus = "checking" | "ready" | "unavailable";
type ContactApiResponse = {
  enabled?: boolean;
  accepted?: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
  error?: { message?: string };
};

export function ContactForm() {
  const [deliveryStatus, setDeliveryStatus] =
    useState<DeliveryStatus>("checking");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Contact service status unavailable");
        return (await response.json()) as ContactApiResponse;
      })
      .then((response) =>
        setDeliveryStatus(response.enabled ? "ready" : "unavailable"),
      )
      .catch(() => {
        if (!controller.signal.aborted) setDeliveryStatus("unavailable");
      });

    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (deliveryStatus !== "ready" || submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setFieldErrors({});
    setFeedback(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: String(data.get("fullName") ?? ""),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          category: String(data.get("category") ?? ""),
          subject: String(data.get("subject") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
        }),
      });
      const result = (await response.json()) as ContactApiResponse;

      if (response.ok && result.accepted === true) {
        setFeedback({
          kind: "success",
          message:
            result.message ??
            "Your enquiry was received by the school’s enquiry service.",
        });
        form.reset();
        return;
      }

      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      setFeedback({
        kind: "error",
        message:
          result.error?.message ??
          "We couldn’t send your enquiry. Please try again later.",
      });
      if (response.status === 503) setDeliveryStatus("unavailable");
    } catch {
      setFeedback({
        kind: "error",
        message:
          "We couldn’t confirm delivery. Your enquiry may not have been sent; please contact the school through an official channel.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const formDisabled = deliveryStatus !== "ready" || submitting;

  return (
    <div className="contact-form-wrap">
      <div
        className={`contact-form-status contact-form-status-${deliveryStatus}`}
        role="status"
      >
        {deliveryStatus === "checking" &&
          "Checking whether secure enquiry delivery is available…"}
        {deliveryStatus === "ready" &&
          "The school enquiry service is ready. A message is acknowledged only after the configured service accepts it."}
        {deliveryStatus === "unavailable" &&
          "This form is not active yet. No message will be sent or stored. Please don’t enter personal information."}
      </div>

      {feedback && (
        <p
          className={`contact-form-feedback contact-form-feedback-${feedback.kind}`}
          role={feedback.kind === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <fieldset disabled={formDisabled}>
          <legend className="sr-only">Send an enquiry to Nyamata High School</legend>
          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-full-name">Full name</label>
              <input
                autoComplete="name"
                id="contact-full-name"
                name="fullName"
                maxLength={120}
                required
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? "contact-full-name-error" : undefined}
              />
              {fieldErrors.fullName && (
                <span className="contact-field-error" id="contact-full-name-error">
                  {fieldErrors.fullName}
                </span>
              )}
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                type="email"
                maxLength={254}
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
              />
              {fieldErrors.email && (
                <span className="contact-field-error" id="contact-email-error">
                  {fieldErrors.email}
                </span>
              )}
            </div>
            <div className="contact-field">
              <label htmlFor="contact-phone">Phone number <span>(optional)</span></label>
              <input
                autoComplete="tel"
                id="contact-phone"
                name="phone"
                type="tel"
                maxLength={40}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
              />
              {fieldErrors.phone && (
                <span className="contact-field-error" id="contact-phone-error">
                  {fieldErrors.phone}
                </span>
              )}
            </div>
            <div className="contact-field">
              <label htmlFor="contact-category">Enquiry category</label>
              <select
                defaultValue=""
                id="contact-category"
                name="category"
                required
                aria-invalid={Boolean(fieldErrors.category)}
                aria-describedby={fieldErrors.category ? "contact-category-error" : undefined}
              >
                <option disabled value="">Choose a category</option>
                {contactEnquiryCategories.map((category) => (
                  <option value={category.value} key={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {fieldErrors.category && (
                <span className="contact-field-error" id="contact-category-error">
                  {fieldErrors.category}
                </span>
              )}
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                maxLength={120}
                required
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
              />
              {fieldErrors.subject && (
                <span className="contact-field-error" id="contact-subject-error">
                  {fieldErrors.subject}
                </span>
              )}
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                maxLength={5000}
                required
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
              />
              {fieldErrors.message && (
                <span className="contact-field-error" id="contact-message-error">
                  {fieldErrors.message}
                </span>
              )}
            </div>
          </div>
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button className="contact-submit" type="submit" disabled={formDisabled}>
            {submitting ? "Sending enquiry…" : "Send enquiry"}
            <span aria-hidden="true">↗</span>
          </button>
        </fieldset>
      </form>
      <p className="contact-form-privacy">
        Please don’t include passwords, financial account details or other
        sensitive personal information in an enquiry.
      </p>
    </div>
  );
}
