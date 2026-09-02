import type { ContactPayload, ContactResponse } from "../types";

/**
 * Sends a contact message to the backend API. The honey pot field
 * (`website`) must be empty; a spam bot filling it gets a fake success.
 */
export async function submitContact(
  payload: ContactPayload,
  signal?: AbortSignal
): Promise<ContactResponse> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });

  if (!res.ok) {
    return { ok: false, error: "smtp" };
  }

  return (await res.json()) as ContactResponse;
}