import { courses } from "@/data/courses";
import { siteInfo } from "@/data/site";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

export const programmeOptions = courses.map((c) => c.programmeName || c.name);

/** True when a real submission endpoint is configured. */
export const isEnquiryConfigured = () => Boolean(API_BASE);

/**
 * Submits a contact/enquiry payload to `${API_BASE}/contact`.
 * Throws when the request fails so the UI can show an honest error.
 */
export async function submitEnquiry(data) {
  if (!API_BASE) throw new Error("Enquiry endpoint not configured");
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to send enquiry");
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
