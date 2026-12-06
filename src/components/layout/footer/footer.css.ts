import { style } from "@vanilla-extract/css";
import { vars } from "#/styles/tokens/theme.css";

export const footer = style({
  flex: "0 0 auto",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: "60px",
  padding: "0 4rem",
  borderTop: `1px solid ${vars.color.border}`,
});
