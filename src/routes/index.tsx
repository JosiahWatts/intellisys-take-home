import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ArticleList } from "#/features/news/components/article-list/article-list";
import { topStoriesQueryOptions } from "#/features/news/queries/news-queries";
import { typography } from "#/styles/tokens/typography.css";

export const Route = createFileRoute("/")({
  component: TopStoriesView,
  loader: ({ context }) => context.queryClient.query(topStoriesQueryOptions()),
});

function TopStoriesView() {
  const { data: topStories } = useSuspenseQuery(topStoriesQueryOptions());

  if (topStories.status === "error") {
    return <h1>Error</h1>;
  }

  return (
    <div>
      <h3 className={typography.eyebrow}>Top Stories</h3>
      <ArticleList articles={topStories.articles} />
    </div>
  );
}
