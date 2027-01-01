export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  || (import.meta.env.DEV ? "" : "https://backend-2-tc5g.onrender.com");

// The admin API returns this after sign-in and with dashboard data; it must be sent back on changes.
let csrfToken = "";

export async function api(url, body, method = body ? "POST" : "GET") {
  const r = await fetch(`${API_BASE_URL}${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(method !== "GET" && url.startsWith("/api/admin/") && csrfToken ? { "X-CSRF-Token": csrfToken } : {}),
    },
    body: body && JSON.stringify(body),
    credentials: "include",
  });
  const d = await r.json().catch(() => ({}));
  if (d.csrf_token) csrfToken = d.csrf_token;
  if (!r.ok) throw new Error(typeof d.detail === "string" ? d.detail : "Please check the form fields.");
  return d;
}
