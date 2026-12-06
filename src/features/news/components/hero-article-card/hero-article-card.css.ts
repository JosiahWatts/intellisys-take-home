import { style } from "@vanilla-extract/css";
import { shape } from "#/styles/tokens/shape.css";
import { vars } from "#/styles/tokens/theme.css";

export const heroArticleCard = style({
  display: "flex",
  flexDirection: "column",
  padding: "1rem 0",
  gap: "2rem",
  borderBottom: `1px solid ${vars.color.border}`,
});

export const heroArticleCardTitle = style({
  color: vars.color.text,
});

export const heroArticleCardImage = style({
  aspectRatio: "16/9",
  borderRadius: shape.radius.sm,
  height: "auto",
  width: "100%",
  objectFit: "cover",
});
