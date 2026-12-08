import { style } from "@vanilla-extract/css";
import { vars } from "#/styles/tokens/theme.css";

export const articleImagePlaceholder = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: vars.color.surfaceHover,
  color: vars.color.textMuted,
});
