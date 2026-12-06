import clsx from "clsx";
import { typography } from "#/styles/tokens/typography.css";
import type { Article } from "../../types";
import { formatPublishedAt } from "../../utils/format-published-at";
import { articleMeta } from "./article-meta.css";

export interface ArticleMetaProps {
  author: Article["author"];
  publishedAt: Article["publishedAt"];
}

/** Byline row shared by the article cards: "Author · Dec 6, 2026". */
export function ArticleMeta({ author, publishedAt }: ArticleMetaProps) {
  return (
    <div className={clsx(typography.metadata, articleMeta)}>
      {author && (
        <>
          <span>{author}</span>
          <span aria-hidden="true">·</span>
        </>
      )}
      <time dateTime={publishedAt}>{formatPublishedAt(publishedAt)}</time>
    </div>
  );
}
