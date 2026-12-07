import clsx from "clsx";
import { typography } from "#/styles/tokens/typography.css";
import type { Article } from "../../types";
import { ArticleMeta } from "../article-meta/article-meta";
import { ReadMoreLink } from "../read-more-link/read-more-link";
import {
  heroArticleCard,
  heroArticleCardImage,
  heroArticleCardTitle,
} from "./hero-article-card.css";

export interface HeroArticleCardProps {
  article: Article;
}

export function HeroArticleCard({ article }: HeroArticleCardProps) {
  return (
    <article className={heroArticleCard}>
      {article.imageUrl && <img className={heroArticleCardImage} src={article.imageUrl} alt="" />}
      <div>
        <h2 className={clsx(typography.display, heroArticleCardTitle)}>{article.title}</h2>
        {article.description && <p className={typography.body}>{article.description}</p>}
        <ArticleMeta author={article.author} publishedAt={article.publishedAt} />
        <ReadMoreLink article={article} />
      </div>
    </article>
  );
}
