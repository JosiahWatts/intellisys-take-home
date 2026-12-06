// Order matters: vanilla-extract emits CSS in import order, so the reset must come first.
import "#/styles/reset.css";
import "#/styles/global.css";

import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import ReactDOM from "react-dom/client";
import { queryClient } from "./query-client";
import { getRouter } from "./router";
import { lightTheme } from "./styles/tokens/theme.css";

document.body.classList.add(lightTheme);

const router = getRouter();

// biome-ignore lint/style/noNonNullAssertion: we know it's there
const rootElement = document.getElementById("app")!;

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}
