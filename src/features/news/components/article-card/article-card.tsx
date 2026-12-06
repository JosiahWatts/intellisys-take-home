import { typography } from "#/styles/tokens/typography.css";
import type { NewsApiArticle } from "../../api/news-api";
import clsx from "clsx";
import {
  articleCard,
  articleCardImage,
  articleCardImageContainer,
  articleCardMetadata,
  articleCardTitle,
} from "./article-card.css";

export interface ArticleCardProps {
  article: NewsApiArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className={articleCard}>
      <div>
        <h3 className={clsx(typography.articleTitle, articleCardTitle)}>{article.title}</h3>
        <p className={typography.body}>{article.description}</p>
        <div className={clsx(typography.metadata, articleCardMetadata)}>
          <span>{article.author}</span>
          <span>·</span>
          <time datatype="2018-07-07">July 7th</time>
        </div>
      </div>
      <figure className={articleCardImageContainer}>
        <img className={articleCardImage} src={article.urlToImage} alt="" />
      </figure>
    </div>
  );
}
