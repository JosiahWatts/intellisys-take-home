import { Footer } from "#/components/layout/footer/footer";
import { Header } from "#/components/layout/header/header";
import { content, app, main } from "#/styles/index.css";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div className={app}>
      <Header />
      <main className={main}>
        <div className={content}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
