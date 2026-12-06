import { typography } from "#/styles/tokens/typography.css";
import clsx from "clsx";
import type { NewsApiArticle } from "../../api/news-api";
import {
  heroArticleCard,
  heroArticleCardImage,
  heroArticleCardImageContainer,
  heroArticleCardMetadata,
  heroArticleCardTitle,
} from "./hero-article-card.css";

export interface HeroArticleCardProps {
  article: NewsApiArticle;
}

export function HeroArticleCard({ article }: HeroArticleCardProps) {
  return (
    <div className={heroArticleCard}>
      <figure className={heroArticleCardImageContainer}>
        <img className={heroArticleCardImage} src={article.urlToImage} alt="" />
      </figure>
      <div>
        <h3 className={clsx(typography.display, heroArticleCardTitle)}>{article.title}</h3>
        <p className={typography.body}>{article.description}</p>
        <div className={clsx(typography.metadata, heroArticleCardMetadata)}>
          <span>{article.author}</span>
          <span>·</span>
          <time datatype="2018-07-07">July 7th</time>
        </div>
      </div>
    </div>
  );
}
