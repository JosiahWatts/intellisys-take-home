import { TopStories } from "#/features/top-stories/top-stories";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: HomeView });

function HomeView() {
  return <TopStories />;
}
