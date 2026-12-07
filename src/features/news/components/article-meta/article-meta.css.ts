import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";

export const articleMeta = style({
  color: vars.color.textMuted,
  display: "flex",
  gap: space[1],
  marginTop: space[2],
});
