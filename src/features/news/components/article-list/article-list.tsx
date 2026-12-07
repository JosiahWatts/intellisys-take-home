import { typography } from "#/styles/tokens/typography.css";
import type { Article } from "../../types";
import { ArticleCard } from "../article-card/article-card";
import { articleListItem } from "./article-list.css";

export interface ArticleListProps {
  articles: Article[];
}

export function ArticleList({ articles }: ArticleListProps) {
  if (articles.length === 0) {
    return <p className={typography.body}>No articles found.</p>;
  }

  return (
    <ul>
      {articles.map((article) => (
        <li className={articleListItem} key={article.id}>
          <ArticleCard article={article} />
        </li>
      ))}
    </ul>
  );
}
