import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";

export const footer = style({
  flex: "0 0 auto",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: "60px",
  paddingInline: space[16],
  borderTop: `1px solid ${vars.color.border}`,
});
