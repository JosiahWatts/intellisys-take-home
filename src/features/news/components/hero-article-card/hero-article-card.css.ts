import { shape } from "#/styles/tokens/shape.css";
import { vars } from "#/styles/tokens/theme.css";
import { style } from "@vanilla-extract/css";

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

export const heroArticleCardMetadata = style({
  color: vars.color.textMuted,
  display: "flex",
  gap: "0.25rem",
  marginTop: "0.5rem",
});

export const heroArticleCardImageContainer = style({
  display: "flex",
  flex: "none",
  margin: 0,
});

export const heroArticleCardImage = style({
  aspectRatio: "16/9",
  borderRadius: shape.radius.sm,
  height: "auto",
  width: "100%",
});
