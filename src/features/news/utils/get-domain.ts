/** Returns the hostname of a URL without a leading "www.", or null if the URL is invalid. */
export function getDomain(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
