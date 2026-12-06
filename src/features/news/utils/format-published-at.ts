// Created once at module scope; Intl formatters are relatively expensive to construct.
const publishedAtFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

/** Formats an ISO timestamp for display, e.g. "Dec 6, 2026" (in the user's locale). */
export function formatPublishedAt(isoDate: string): string {
  return publishedAtFormatter.format(new Date(isoDate));
}
