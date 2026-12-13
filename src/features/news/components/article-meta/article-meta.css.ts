import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";

export const articleMeta = style({
  color: vars.color.textMuted,
  display: "flex",
  flexWrap: "wrap",
  gap: space[1],
  marginTop: space[2],
});

export const visitedTag = style({
  alignItems: "center",
  display: "inline-flex",
  gap: space[1],
  color: vars.color.text,
  fontWeight: 600,
});

export const visitedTagIcon = style({
  color: vars.color.primary,
});
