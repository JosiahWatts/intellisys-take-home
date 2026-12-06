import { style } from "@vanilla-extract/css";
import { vars } from "#/styles/tokens/theme.css";

export const header = style({
  flex: "0 0 auto",
  display: "flex",
  justifyContent: "space-between",
  padding: "1rem 4rem",
  borderBottom: `1px solid ${vars.color.border}`,
});
