import type { NewsApiArticle, NewsApiResponse } from "./news-api.types";

export const mockNewsResponse: NewsApiResponse = {
  status: "ok",
  totalResults: 4,
  articles: [
    {
      author: "Sarah Johnson",
      title: "Tech Companies Race to Develop Next Generation of AI",
      source: {
        id: "tech-daily",
        name: "Tech Daily",
      },
      description:
        "Leading technology companies are investing billions in artificial intelligence research as competition intensifies.",
      url: "https://example.com/ai-development",
      urlToImage: "https://picsum.photos/seed/ai/800/450",
      publishedAt: "2026-12-06T14:30:00Z",
      content:
        "The race to develop more advanced artificial intelligence systems continues to accelerate. Major technology companies are expanding their research teams and investing heavily in infrastructure to support increasingly sophisticated AI models.",
    },
    {
      author: "Michael Chen",
      title: "Global Markets Show Signs of Recovery",
      source: {
        id: "world-business",
        name: "World Business News",
      },
      description:
        "International markets experienced a positive week as investors responded to encouraging economic indicators.",
      url: "https://example.com/global-markets",
      urlToImage: "https://picsum.photos/seed/markets/800/450",
      publishedAt: "2026-12-06T12:15:00Z",
      content:
        "Stock markets around the world posted gains this week following the release of stronger-than-expected economic data. Analysts suggest that improving consumer confidence and stabilizing inflation could contribute to continued growth.",
    },
    {
      author: "Emily Rodriguez",
      title: "Scientists Discover New Approach to Renewable Energy",
      source: {
        id: "science-today",
        name: "Science Today",
      },
      description:
        "Researchers have developed a promising new technique that could make renewable energy storage more efficient.",
      url: "https://example.com/renewable-energy",
      urlToImage: "https://picsum.photos/seed/energy/800/450",
      publishedAt: "2026-12-06T09:45:00Z",
      content:
        "A team of international researchers has announced a breakthrough in energy storage technology. The new approach could significantly improve the efficiency of renewable energy systems and help address one of the biggest challenges facing clean energy adoption.",
    },
    {
      author: "David Thompson",
      title: "Major Cities Announce New Public Transportation Initiatives",
      source: {
        id: "daily-news",
        name: "The Daily News",
      },
      description:
        "Several major cities are investing in public transportation improvements to reduce congestion and emissions.",
      url: "https://example.com/public-transportation",
      urlToImage: "https://picsum.photos/seed/transport/800/450",
      publishedAt: "2026-12-05T18:20:00Z",
      content:
        "City officials across the country have announced new initiatives aimed at modernizing public transportation. Plans include expanded electric bus fleets, improved rail infrastructure, and investments in more accessible transit systems.",
    },
  ],
};

export const mockNewsError: NewsApiResponse = {
  status: "error",
  code: "unexpectedError",
  message: "Something went wrong while fetching the latest news.",
};

const MOCK_SEARCH_TOTAL_RESULTS = 45;

/** Pages through a generated list of unique articles so pagination can be exercised. */
export function getMockSearchResponse(page: number, pageSize: number): NewsApiResponse {
  if (mockNewsResponse.status === "error") return mockNewsResponse;

  const baseArticles = mockNewsResponse.articles;
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, MOCK_SEARCH_TOTAL_RESULTS);
  const articles: NewsApiArticle[] = [];

  for (let index = start; index < end; index++) {
    const article = baseArticles[index % baseArticles.length];
    articles.push({
      ...article,
      title: `${article.title} (${index + 1})`,
      url: `${article.url}?result=${index + 1}`,
    });
  }

  return { status: "ok", totalResults: MOCK_SEARCH_TOTAL_RESULTS, articles };
}
