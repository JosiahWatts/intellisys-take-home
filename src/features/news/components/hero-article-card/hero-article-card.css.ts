import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize, typography } from "#/styles/tokens/typography.css";

export const heroArticleCard = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  paddingBlock: space[4],
  gap: space[8],
  borderBottom: `1px solid ${vars.color.border}`,
});

export const heroArticleCardTitle = recipe({
  base: [
    typography.display,
    {
      color: vars.color.text,
      selectors: {
        [`${heroArticleCard}:hover &`]: {
          color: vars.color.primary,
        },
      },
      "@media": {
        [media.mobile]: {
          fontSize: fontSize["3xl"],
        },
      },
    },
  ],
  variants: {
    visited: {
      true: { color: vars.color.textMuted },
    },
  },
});

export const heroArticleCardImageFrame = style({
  borderRadius: shape.radius.sm,
  overflow: "hidden",
});

export const heroArticleCardImage = style({
  aspectRatio: "16/9",
  height: "auto",
  width: "100%",
  objectFit: "cover",
  transition: "transform 0.6s ease",
  selectors: {
    [`${heroArticleCard}:hover &, ${heroArticleCard}:focus-within &`]: {
      transform: "scale(1.03)",
    },
  },
  "@media": {
    [media.reducedMotion]: {
      transition: "none",
      selectors: {
        [`${heroArticleCard}:hover &, ${heroArticleCard}:focus-within &`]: {
          transform: "none",
        },
      },
    },
  },
});
