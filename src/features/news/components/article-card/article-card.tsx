import { useIsVisited } from "../../stores/visited-store";
import type { Article } from "../../types";
import { ArticleImage } from "../article-image/article-image";
import { ArticleMeta } from "../article-meta/article-meta";
import { ReadMoreLink } from "../read-more-link/read-more-link";
import {
  articleCard,
  articleCardDescription,
  articleCardImage,
  articleCardImageFrame,
  articleCardTitle,
} from "./article-card.css";

export interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const visited = useIsVisited(article.url);

  return (
    <article className={articleCard}>
      <div>
        <h2 className={articleCardTitle({ visited })}>{article.title}</h2>
        {article.description && <p className={articleCardDescription}>{article.description}</p>}
        <ArticleMeta author={article.author} publishedAt={article.publishedAt} visited={visited} />
        <ReadMoreLink article={article} />
      </div>
      <ArticleImage
        src={article.imageUrl}
        frameClassName={articleCardImageFrame}
        imageClassName={articleCardImage}
        loading="lazy"
      />
    </article>
  );
}
