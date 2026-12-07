import clsx from "clsx";
import { typography } from "#/styles/tokens/typography.css";
import type { Article } from "../../types";
import { ArticleMeta } from "../article-meta/article-meta";
import { ReadMoreLink } from "../read-more-link/read-more-link";
import { articleCard, articleCardImage, articleCardTitle } from "./article-card.css";

export interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className={articleCard}>
      <div>
        <h2 className={clsx(typography.articleTitle, articleCardTitle)}>{article.title}</h2>
        {article.description && <p className={typography.body}>{article.description}</p>}
        <ArticleMeta author={article.author} publishedAt={article.publishedAt} />
        <ReadMoreLink article={article} />
      </div>
      {article.imageUrl && (
        <img className={articleCardImage} src={article.imageUrl} alt="" loading="lazy" />
      )}
    </article>
  );
}
