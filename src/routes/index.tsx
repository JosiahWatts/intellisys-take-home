import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ArticleList } from "#/features/news/components/article-list/article-list";
import { HeroArticleCard } from "#/features/news/components/hero-article-card/hero-article-card";
import { topStoriesQueryOptions } from "#/features/news/queries/news-queries";
import { typography } from "#/styles/tokens/typography.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Top stories | NewsRoom" }] }),
  component: TopStoriesView,
  loader: ({ context }) => context.queryClient.query(topStoriesQueryOptions()),
});

function TopStoriesView() {
  const { data: topStories } = useSuspenseQuery(topStoriesQueryOptions());
  const hero = topStories.articles.find((article) => article.imageUrl) ?? topStories.articles[0];
  const rest = topStories.articles.filter((article) => article !== hero);

  return (
    <div>
      <h1 className={typography.eyebrow}>Top Stories</h1>
      {hero && <HeroArticleCard article={hero} />}
      <ArticleList articles={rest} />
    </div>
  );
}
