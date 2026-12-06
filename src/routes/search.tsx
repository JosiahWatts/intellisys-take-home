import { Search } from "#/features/search/search";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/search")({
  component: SearchView,
});

function SearchView() {
  return <Search />;
}
