import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { Footer } from "#/components/layout/footer/footer";
import { Header } from "#/components/layout/header/header";
import { LeaveSiteDialog } from "#/features/news/components/leave-site-dialog/leave-site-dialog";
import { app, content, main } from "#/styles/index.css";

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
      <LeaveSiteDialog />
    </div>
  );
}
