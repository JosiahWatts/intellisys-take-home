import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKey } from "#/storage-key";

type VisitedState = {
  visited: Record<string, true>;
  markVisited: (url: string) => void;
};

export const useVisitedStore = create<VisitedState>()(
  persist(
    (set) => ({
      visited: {},
      markVisited: (url) => set((state) => ({ visited: { ...state.visited, [url]: true } })),
    }),
    {
      name: storageKey("visited"),
      version: 1,
      partialize: (state) => ({ visited: state.visited }),
    },
  ),
);

export function useIsVisited(url: string) {
  return useVisitedStore((state) => state.visited[url] === true);
}
