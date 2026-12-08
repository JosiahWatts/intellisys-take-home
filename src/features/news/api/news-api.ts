import type { ArticleFeed } from "../types";
import type { NewsApiResponse, SearchParams } from "./news-api.types";
import { toArticleFeed } from "./news-mappers";

export const SEARCH_PAGE_SIZE = 20;
/** NewsAPI's free tier refuses to page past the first 100 results. */
export const MAX_SEARCH_RESULTS = 100;
export const REQUEST_TIMEOUT_MS = 10000;

type QueryParams = Record<string, string | number | undefined>;

class NewsApi {
  private readonly BASE_URL = "https://newsapi.org/v2";
  private readonly API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  private readonly DEFAULT_COUNTRY = "us";
  private readonly DEFAULT_LANGUAGE = "en";

  search(
    { q, sortBy, page = 1, pageSize = SEARCH_PAGE_SIZE }: SearchParams,
    signal?: AbortSignal,
  ): Promise<ArticleFeed> {
    return this.get(
      "/everything",
      { q, sortBy, page, pageSize, language: this.DEFAULT_LANGUAGE },
      signal,
    );
  }

  getTopHeadlines(signal?: AbortSignal): Promise<ArticleFeed> {
    return this.get("/top-headlines", { country: this.DEFAULT_COUNTRY }, signal);
  }

  private async get(path: string, params: QueryParams, signal?: AbortSignal) {
    if (!this.API_KEY) {
      throw new Error("Missing VITE_NEWS_API_KEY. Add it!");
    }

    const searchParams = new URLSearchParams({ apiKey: this.API_KEY });
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        searchParams.set(key, String(value));
      }
    }

    const response = await this.fetchWithTimeout(`${this.BASE_URL}${path}?${searchParams}`, signal);
    const body: NewsApiResponse = await response.json();

    return toArticleFeed(body);
  }

  private async fetchWithTimeout(url: string, signal?: AbortSignal) {
    const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const requestSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;

    try {
      return await fetch(url, { signal: requestSignal });
    } catch (err) {
      const isTimeoutError = err instanceof DOMException && err.name === "TimeoutError";
      if (isTimeoutError) {
        throw new Error(
          "The request took too long to complete. Check your connection and try again.",
        );
      }
      throw err;
    }
  }
}

export const newsApi = new NewsApi();
