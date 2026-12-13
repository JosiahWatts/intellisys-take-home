import clsx from "clsx";
import type { MouseEvent } from "react";
import { button } from "#/components/ui/button/button.css";
import { Icon } from "#/components/ui/icon/icon";
import { visuallyHidden } from "#/styles/utilities.css";
import { useVisitedStore } from "../../stores/visited-store";
import type { Article } from "../../types";
import { leaveSiteDialogHandle } from "../leave-site-dialog/leave-site-dialog-handle";
import { readMoreLink } from "./read-more-link.css";

export interface ReadMoreLinkProps {
  article: Pick<Article, "title" | "url">;
}

export function ReadMoreLink({ article }: ReadMoreLinkProps) {
  const markVisited = useVisitedStore((state) => state.markVisited);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Let modified clicks (new tab, new window, download) go straight to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      markVisited(article.url);
      return;
    }

    event.preventDefault();
    leaveSiteDialogHandle.openWithPayload(article.url);
  }

  return (
    <a
      className={clsx(button({ variant: "link" }), readMoreLink)}
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
    >
      Read more
      <Icon type="external" size={14} />
      <span className={visuallyHidden}>: {article.title} (opens another site)</span>
    </a>
  );
}
