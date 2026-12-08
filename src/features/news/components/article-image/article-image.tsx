import clsx from "clsx";
import { useState } from "react";
import { Icon } from "#/components/ui/icon/icon";
import { articleImagePlaceholder } from "./article-image.css";

export interface ArticleImageProps {
  src: string | null;
  frameClassName: string;
  imageClassName: string;
  loading?: "eager" | "lazy";
}

export function ArticleImage({ src, frameClassName, imageClassName, loading }: ArticleImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={frameClassName}>
        <div className={clsx(imageClassName, articleImagePlaceholder)}>
          <Icon type="newspaper" size={32} aria-hidden />
        </div>
      </div>
    );
  }

  return (
    <div className={frameClassName}>
      <img
        className={imageClassName}
        src={src}
        alt=""
        loading={loading}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
