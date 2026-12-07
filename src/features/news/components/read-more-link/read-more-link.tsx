import clsx from "clsx";
import { button } from "#/components/ui/button/button.css";
import { ArrowUpRightIcon } from "#/components/ui/icons/arrow-up-right-icon";
import { visuallyHidden } from "#/styles/utilities.css";
import type { Article } from "../../types";
import { readMoreLink } from "./read-more-link.css";

export interface ReadMoreLinkProps {
  article: Pick<Article, "title" | "url">;
}

export function ReadMoreLink({ article }: ReadMoreLinkProps) {
  return (
    <a
      className={clsx(button({ variant: "link" }), readMoreLink)}
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      Read more
      <ArrowUpRightIcon />
      <span className={visuallyHidden}>: {article.title} (opens another site)</span>
    </a>
  );
}
