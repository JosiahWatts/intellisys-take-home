import { style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize, typography } from "#/styles/tokens/typography.css";

export const heroArticleCard = style({
  display: "flex",
  flexDirection: "column",
  paddingBlock: space[4],
  gap: space[8],
  borderBottom: `1px solid ${vars.color.border}`,
});

export const heroArticleCardTitle = style([
  typography.display,
  {
    color: vars.color.text,
    "@media": {
      [media.mobile]: {
        fontSize: fontSize["3xl"],
      },
    },
  },
]);

export const heroArticleCardImage = style({
  aspectRatio: "16/9",
  borderRadius: shape.radius.sm,
  height: "auto",
  width: "100%",
  objectFit: "cover",
});
