import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Fail fast: the default 3 retries delay the error state and burn the API rate limit.
      retry: 1,
    },
  },
});
