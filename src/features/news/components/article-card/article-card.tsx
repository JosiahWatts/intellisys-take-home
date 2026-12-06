import { typography } from "#/styles/tokens/typography.css";
import clsx from "clsx";
import type { Article } from "../../types";
import { formatPublishedAt } from "../../utils/format-published-at";
import {
  articleCard,
  articleCardImage,
  articleCardImageContainer,
  articleCardMetadata,
  articleCardTitle,
} from "./article-card.css";

export interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className={articleCard}>
      <div>
        <h3 className={clsx(typography.articleTitle, articleCardTitle)}>{article.title}</h3>
        {article.description && <p className={typography.body}>{article.description}</p>}
        <div className={clsx(typography.metadata, articleCardMetadata)}>
          {article.author && (
            <>
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time>
        </div>
      </div>
      {article.imageUrl && (
        <figure className={articleCardImageContainer}>
          <img className={articleCardImage} src={article.imageUrl} alt="" />
        </figure>
      )}
    </div>
  );
}
