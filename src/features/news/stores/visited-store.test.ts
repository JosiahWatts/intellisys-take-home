import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { storageKey } from "#/storage-key";
import { useIsVisited, useVisitedStore } from "./visited-store";

const url = "https://example.com/story";
const key = storageKey("visited");

beforeEach(() => {
  localStorage.clear();
  useVisitedStore.setState({ visited: {} });
});

describe("useVisitedStore", () => {
  it("marks an article as visited", () => {
    useVisitedStore.getState().markVisited(url);

    expect(useVisitedStore.getState().visited).toEqual({ [url]: true });
  });

  it("keeps earlier visits when marking a new one", () => {
    const other = "https://example.com/other";

    useVisitedStore.getState().markVisited(url);
    useVisitedStore.getState().markVisited(other);

    expect(useVisitedStore.getState().visited).toEqual({ [url]: true, [other]: true });
  });

  it("persists only the visited map to localStorage", () => {
    useVisitedStore.getState().markVisited(url);

    const stored = JSON.parse(localStorage.getItem(key) ?? "null");
    expect(stored).toEqual({ state: { visited: { [url]: true } }, version: 1 });
  });

  it("restores visits from localStorage", async () => {
    localStorage.setItem(key, JSON.stringify({ state: { visited: { [url]: true } }, version: 1 }));

    await useVisitedStore.persist.rehydrate();

    expect(useVisitedStore.getState().visited).toEqual({ [url]: true });
  });
});

describe("useIsVisited", () => {
  it("is false for an unvisited article", () => {
    const { result } = renderHook(() => useIsVisited(url));

    expect(result.current).toBe(false);
  });

  it("updates when the article is marked visited", () => {
    const { result } = renderHook(() => useIsVisited(url));

    act(() => useVisitedStore.getState().markVisited(url));

    expect(result.current).toBe(true);
  });
});
