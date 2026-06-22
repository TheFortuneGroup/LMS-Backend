// lib/services/apiClient.js
//
// Shared HTTP plumbing for every feature service (courseService, quizService, …).
// Nothing feature-specific lives here — just the fetch wrapper, auth header
// helper, and consistent error parsing so every service throws the same
// shape of Error no matter which backend endpoint it called.

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function authHeaders(token, extra = {}) {
  const headers = { "Content-Type": "application/json", ...extra };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

export function toApiUrl(path) {
  if (!path) return null;
  return path.startsWith("http") ? path : `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
}

/**
 * Turn a failed Response into a single human-readable message.
 * Handles every shape the backend can return:
 *   - { detail: "message" }                      → our custom exceptions
 *   - { detail: [{ loc, msg, type }, ...] }       → FastAPI/Pydantic validation errors
 *   - anything else / empty body                  → generic fallback
 */
async function parseErrorMessage(res) {
  let body = null;
  try {
    body = await res.json();
  } catch {
    // non-JSON body — fall through to generic message
  }

  if (body) {
    if (typeof body.detail === "string") return body.detail;
    if (Array.isArray(body.detail)) {
      return body.detail
        .map((d) => (d.loc ? `${d.loc[d.loc.length - 1]}: ${d.msg}` : d.msg || JSON.stringify(d)))
        .join("; ");
    }
    if (body.message) return body.message;
  }
  return `Request failed (${res.status})`;
}

/** Core JSON request helper. All feature services call this. */
export async function apiRequest(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, options);
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  if (res.status === 204) return null;
  return res.json();
}

/** Multipart file upload helper (avatars, thumbnails, videos, submissions…). */
export async function apiUpload(path, token, file, fieldName = "file") {
  const form = new FormData();
  form.append(fieldName, file);
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: form,
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  return res.json(); // { path }
}
