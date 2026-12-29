import { courses } from "@/data/courses";
import { siteInfo } from "@/data/site";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

export const programmeOptions = courses.map((c) => c.programmeName || c.name);

/** True when a real submission endpoint is configured. */
export const isEnquiryConfigured = () => Boolean(API_BASE);

/**
 * Builds a mailto: link with the enquiry pre-filled and formatted,
 * addressed to the institute's email.
 */
function buildEnquiryMailto({ name, email, phone, programme, message }) {
  const subject = `Enquiry: ${programme || "General enquiry"} | ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    `Programme of interest: ${programme || "General enquiry"}`,
    "",
    "Message:",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${siteInfo.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Submits a contact/enquiry payload.
 * When VITE_API_BASE_URL is set it POSTs to `${API_BASE}/contact`;
 * otherwise it opens the visitor's email app (Gmail etc.) with the
 * enquiry pre-filled via mailto:.
 * Returns "endpoint" or "mailto" so the UI can word its confirmation.
 * Throws when an API submission fails so the UI can show an honest error.
 */
export async function submitEnquiry(data) {
  if (!API_BASE) {
    window.location.href = buildEnquiryMailto(data);
    return "mailto";
  }
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to send enquiry");
  return "endpoint";
}

/** Submits a newsletter signup. */
export async function submitNewsletter(data) {
  if (!API_BASE) throw new Error("Newsletter endpoint not configured");
  const res = await fetch(`${API_BASE}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to subscribe");
}

export { siteInfo };
