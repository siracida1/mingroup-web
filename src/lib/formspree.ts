export const FORMSPREE_URL = "https://formspree.io/f/xdenpyoa";

export async function sendToFormspree(fields: Record<string, string | undefined>) {
  const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined && v !== ""));
  const res = await fetch(FORMSPREE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(clean),
  });
  if (!res.ok) throw new Error(`Formspree ${res.status}`);
}
