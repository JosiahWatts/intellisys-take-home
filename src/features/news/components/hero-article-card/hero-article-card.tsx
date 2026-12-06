import { typography } from "#/styles/tokens/typography.css";
import clsx from "clsx";
import type { Article } from "../../types";
import { formatPublishedAt } from "../../utils/format-published-at";
import {
  heroArticleCard,
  heroArticleCardImage,
  heroArticleCardImageContainer,
  heroArticleCardMetadata,
  heroArticleCardTitle,
} from "./hero-article-card.css";

export interface HeroArticleCardProps {
  article: Article;
}

export function HeroArticleCard({ article }: HeroArticleCardProps) {
  return (
    <div className={heroArticleCard}>
      {article.imageUrl && (
        <figure className={heroArticleCardImageContainer}>
          <img className={heroArticleCardImage} src={article.imageUrl} alt="" />
        </figure>
      )}
      <div>
        <h3 className={clsx(typography.display, heroArticleCardTitle)}>{article.title}</h3>
        {article.description && <p className={typography.body}>{article.description}</p>}
        <div className={clsx(typography.metadata, heroArticleCardMetadata)}>
          {article.author && (
            <>
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time>
        </div>
      </div>
    </div>
  );
}
