import type { InfiniteData } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { getMockSearchResponse } from "../api/mock-data";
import { MAX_SEARCH_RESULTS, SEARCH_PAGE_SIZE } from "../api/news-api";
import { toArticleFeed } from "../api/news-mappers";
import type { ArticleFeed } from "../types";
import { searchQueryOptions } from "./news-queries";

const options = searchQueryOptions({ q: "climate" });

function getNextPageParam(lastPage: ArticleFeed, lastPageParam: number) {
  return options.getNextPageParam(lastPage, [lastPage], lastPageParam, [lastPageParam]);
}

function mockPage(page: number) {
  return toArticleFeed(getMockSearchResponse(page, SEARCH_PAGE_SIZE));
}

describe("searchQueryOptions", () => {
  describe("getNextPageParam", () => {
    it("asks for the next page while results remain", () => {
      // The mock has 45 results: pages of 20, 20 and 5.
      expect(getNextPageParam(mockPage(1), 1)).toBe(2);
    });

    it("stops once every result has been loaded", () => {
      expect(getNextPageParam(mockPage(3), 3)).toBeUndefined();
    });

    it("stops at NewsAPI's free-tier cap even when more results exist", () => {
      const lastPage: ArticleFeed = { ...mockPage(1), totalResults: 5000 };
      const lastAllowedPage = MAX_SEARCH_RESULTS / SEARCH_PAGE_SIZE;

      expect(getNextPageParam(lastPage, lastAllowedPage - 1)).toBe(lastAllowedPage);
      expect(getNextPageParam(lastPage, lastAllowedPage)).toBeUndefined();
    });
  });

  describe("select", () => {
    it("flattens pages and drops articles repeated across pages", () => {
      const firstPage = mockPage(1);
      const data: InfiniteData<ArticleFeed, number> = {
        pages: [firstPage, firstPage],
        pageParams: [1, 2],
      };

      const results = options.select?.(data);

      expect(results?.articles).toHaveLength(SEARCH_PAGE_SIZE);
      expect(results?.totalResults).toBe(45);
      expect(results?.loadedPages).toBe(2);
    });
  });
});
