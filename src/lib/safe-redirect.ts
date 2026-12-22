/**
 * Returns `value` only if it is a path on this site, such as "/account".
 * Anything else, such as "//evil.example" or "https://evil.example", returns
 * `fallback`. This stops links that send shoppers to a fake site after sign-in.
 */
export function safeNextPath(value: unknown, fallback = "/account"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;

  const base = "http://atlet.invalid";
  try {
    const url = new URL(value, base);
    if (url.origin !== base) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
