import { typography } from "#/styles/tokens/typography.css";
import { useIsVisited } from "../../stores/visited-store";
import type { Article } from "../../types";
import { ArticleImage } from "../article-image/article-image";
import { ArticleMeta } from "../article-meta/article-meta";
import { ReadMoreLink } from "../read-more-link/read-more-link";
import {
  heroArticleCard,
  heroArticleCardImage,
  heroArticleCardImageFrame,
  heroArticleCardTitle,
} from "./hero-article-card.css";

export interface HeroArticleCardProps {
  article: Article;
}

export function HeroArticleCard({ article }: HeroArticleCardProps) {
  const visited = useIsVisited(article.url);

  return (
    <article className={heroArticleCard}>
      <ArticleImage
        src={article.imageUrl}
        frameClassName={heroArticleCardImageFrame}
        imageClassName={heroArticleCardImage}
      />
      <div>
        <h2 className={heroArticleCardTitle({ visited })}>{article.title}</h2>
        {article.description && <p className={typography.body}>{article.description}</p>}
        <ArticleMeta author={article.author} publishedAt={article.publishedAt} visited={visited} />
        <ReadMoreLink article={article} />
      </div>
    </article>
  );
}
