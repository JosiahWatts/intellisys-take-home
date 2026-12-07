import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/search")({
  component: SearchView,
});

function SearchView() {
  return <h1>Hi there</h1>;
}
