import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize, typography } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const articleCard = style({
  position: "relative",
  display: "flex",
  alignItems: "flex-start",
  paddingBlock: space[4],
  gap: space[8],
  "@media": {
    [media.mobile]: {
      gap: space[4],
    },
  },
});

export const articleCardTitle = recipe({
  base: [
    typography.articleTitle,
    {
      color: vars.color.text,
      selectors: {
        [`${articleCard}:hover &`]: {
          color: vars.color.primary,
        },
      },
      "@media": {
        [media.mobile]: {
          fontSize: fontSize.xl,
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

export const articleCardDescription = style([
  typography.body,
  {
    marginTop: space[2],
  },
]);

export const articleCardImageFrame = style({
  flexShrink: 0,
  borderRadius: shape.radius.sm,
  overflow: "hidden",
});

export const articleCardImage = style({
  aspectRatio: "3/2",
  height: 150,
  width: "auto",
  objectFit: "cover",
  transition: "transform 0.6s ease",
  selectors: {
    [`${articleCard}:hover &, ${articleCard}:focus-within &`]: {
      transform: "scale(1.03)",
    },
  },
  "@media": {
    [media.mobile]: {
      height: rem(96),
    },
    [media.reducedMotion]: {
      transition: "none",
      selectors: {
        [`${articleCard}:hover &, ${articleCard}:focus-within &`]: {
          transform: "none",
        },
      },
    },
  },
});
