import { shape } from "#/styles/tokens/shape.css";
import { vars } from "#/styles/tokens/theme.css";
import { style } from "@vanilla-extract/css";

export const articleCard = style({
  display: "flex",
  alignItems: "center",
  padding: "1rem 0",
  gap: "2rem",
});

export const articleCardTitle = style({
  color: vars.color.text,
});

export const articleCardMetadata = style({
  color: vars.color.textMuted,
  display: "flex",
  gap: "0.25rem",
  marginTop: "0.5rem",
});

export const articleCardImageContainer = style({
  display: "flex",
  flex: "none",
  margin: 0,
});

export const articleCardImage = style({
  aspectRatio: "3/2",
  borderRadius: shape.radius.sm,
  height: 150,
  width: "auto",
});
