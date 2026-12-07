import { style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize, typography } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const articleCard = style({
  display: "flex",
  alignItems: "center",
  paddingBlock: space[4],
  gap: space[8],
  "@media": {
    [media.mobile]: {
      gap: space[4],
    },
  },
});

export const articleCardTitle = style([
  typography.articleTitle,
  {
    color: vars.color.text,
    "@media": {
      [media.mobile]: {
        fontSize: fontSize.xl,
      },
    },
  },
]);

export const articleCardImage = style({
  flexShrink: 0,
  aspectRatio: "3/2",
  borderRadius: shape.radius.sm,
  height: 150,
  width: "auto",
  objectFit: "cover",
  "@media": {
    [media.mobile]: {
      height: rem(96),
    },
  },
});
