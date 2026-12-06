import { TopStories } from "#/features/top-stories/top-stories";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/top-stories")({
  component: TopStoriesView,
});

function TopStoriesView() {
  return <TopStories />;
}
