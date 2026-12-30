export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  || (import.meta.env.DEV ? "" : "https://backend-2-tc5g.onrender.com");

export async function api(url, body, method = body ? "POST" : "GET") {
  const r = await fetch(`${API_BASE_URL}${url}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
    credentials: "include",
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(typeof d.detail === "string" ? d.detail : "Please check the form fields.");
  return d;
}
