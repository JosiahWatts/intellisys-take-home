import type { Article } from "../../types";
import { ArticleCard } from "../article-card/article-card";
import { HeroArticleCard } from "../hero-article-card/hero-article-card";
import { articleListItem } from "./article-list.css";

export interface ArticleListProps {
  articles: Article[];
}

export function ArticleList({ articles }: ArticleListProps) {
  const hero = articles[0];

  return (
    <div>
      <HeroArticleCard article={hero} />
      <ul>
        {articles.map((article) => (
          <li className={articleListItem} key={article.id}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
    </div>
  );
}
