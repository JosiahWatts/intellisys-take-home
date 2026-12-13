import clsx from "clsx";
import { Icon } from "#/components/ui/icon/icon";
import { typography } from "#/styles/tokens/typography.css";
import type { Article } from "../../types";
import { formatPublishedAt } from "../../utils/format-published-at";
import { articleMeta, visitedTag, visitedTagIcon } from "./article-meta.css";

export interface ArticleMetaProps {
  author: Article["author"];
  publishedAt: Article["publishedAt"];
  visited: boolean;
}

/** Byline row shared by the article cards: "Author · Dec 6, 2026 · Visited". */
export function ArticleMeta({ author, publishedAt, visited }: ArticleMetaProps) {
  return (
    <div className={clsx(typography.metadata, articleMeta)}>
      {visited && (
        <>
          <span className={visitedTag}>
            <Icon className={visitedTagIcon} type="check" size={14} aria-hidden="true" />
            Visited
          </span>
          <span aria-hidden="true">·</span>
        </>
      )}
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
