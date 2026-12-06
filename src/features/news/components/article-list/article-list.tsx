import type { NewsApiArticle } from "../../api/news-api";
import { ArticleCard } from "../article-card/article-card";
import { HeroArticleCard } from "../hero-article-card/hero-article-card";
import { articleListItem } from "./article-list.css";

export interface ArticleListProps {
  articles: NewsApiArticle[];
}

export function ArticleList({ articles }: ArticleListProps) {
  const hero = articles[0];

  return (
    <div>
      <HeroArticleCard article={hero} />
      <ul>
        {articles.map((article, index) => (
          <li className={articleListItem} key={index}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
    </div>
  );
}
