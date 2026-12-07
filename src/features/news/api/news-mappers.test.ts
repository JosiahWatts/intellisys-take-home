import { describe, expect, it } from "vitest";
import { mockNewsError, mockNewsResponse } from "./mock-data";
import type { NewsApiArticle } from "./news-api.types";
import { toArticle, toArticleFeed } from "./news-mappers";

const rawArticle: NewsApiArticle = {
  author: null,
  title: "Council approves transit plan",
  source: { id: null, name: "Metro Ledger" },
  description: null,
  url: "https://metroledger.com/transit-plan",
  urlToImage: null,
  publishedAt: "2026-12-06T12:00:00Z",
  content: null,
};

describe("toArticle", () => {
  it("maps a raw article, using its url as the id", () => {
    expect(toArticle(rawArticle)).toEqual({
      id: "https://metroledger.com/transit-plan",
      title: "Council approves transit plan",
      description: null,
      url: "https://metroledger.com/transit-plan",
      imageUrl: null,
      author: null,
      sourceName: "Metro Ledger",
      publishedAt: "2026-12-06T12:00:00Z",
    });
  });
});

describe("toArticleFeed", () => {
  it("maps every article in a successful response", () => {
    const feed = toArticleFeed(mockNewsResponse);

    expect(feed.totalResults).toBe(4);
    expect(feed.articles).toHaveLength(4);
  });

  it("drops NewsAPI's [Removed] placeholder articles", () => {
    const feed = toArticleFeed({
      status: "ok",
      totalResults: 2,
      articles: [rawArticle, { ...rawArticle, title: "[Removed]", url: "https://removed.com" }],
    });

    expect(feed.articles.map((article) => article.id)).toEqual([rawArticle.url]);
  });

  it("throws the API's message on an error response", () => {
    expect(() => toArticleFeed(mockNewsError)).toThrow(
      "Something went wrong while fetching the latest news.",
    );
  });
});
