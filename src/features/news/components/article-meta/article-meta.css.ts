import { style } from "@vanilla-extract/css";
import { vars } from "#/styles/tokens/theme.css";

export const articleMeta = style({
  color: vars.color.textMuted,
  display: "flex",
  gap: "0.25rem",
  marginTop: "0.5rem",
});
