import { topStoriesQueryOptions } from "#/features/news/queries/news-queries";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: TopStoriesView,
  loader: ({ context }) => context.queryClient.query(topStoriesQueryOptions()),
});

function TopStoriesView() {
  const { data: stories } = useSuspenseQuery(topStoriesQueryOptions());

  if (stories.status === "error") {
    return <h1>Error</h1>;
  }

  return <h1>Top Stories({stories.totalResults})</h1>;
}
