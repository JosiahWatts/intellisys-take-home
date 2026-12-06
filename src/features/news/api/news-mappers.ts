import type { Article, ArticleFeed } from "../types";
import type { NewsApiArticle, NewsApiResponse } from "./news-api";

/** NewsAPI returns taken-down articles as placeholders with this title. */
const REMOVED_PLACEHOLDER = "[Removed]";

export function toArticle(raw: NewsApiArticle): Article {
  return {
    id: raw.url,
    title: raw.title,
    description: raw.description,
    url: raw.url,
    imageUrl: raw.urlToImage,
    author: raw.author,
    sourceName: raw.source.name,
    publishedAt: raw.publishedAt,
  };
}

/** Unwraps a NewsAPI response into an ArticleFeed, throwing on API errors. */
export function toArticleFeed(response: NewsApiResponse): ArticleFeed {
  if (response.status === "error") {
    throw new Error(response.message);
  }

  return {
    totalResults: response.totalResults,
    articles: response.articles
      .filter((article) => article.title !== REMOVED_PLACEHOLDER)
      .map(toArticle),
  };
}
