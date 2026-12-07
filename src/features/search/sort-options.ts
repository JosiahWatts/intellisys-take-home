import type { SegmentedControlOption } from "#/components/ui/segmented-control/segmented-control";
import type { SortBy } from "#/features/news/api/news-api.types";

export const SORT_OPTIONS = [
  { value: "relevancy", label: "Best match" },
  { value: "popularity", label: "Popular sources" },
  { value: "publishedAt", label: "Newest" },
] as const satisfies readonly SegmentedControlOption<SortBy>[];

export const DEFAULT_SORT: SortBy = "relevancy";

export function isSortBy(value: unknown): value is SortBy {
  return SORT_OPTIONS.some((option) => option.value === value);
}
