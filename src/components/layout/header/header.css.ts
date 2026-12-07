import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";

export const header = style({
  flex: "0 0 auto",
  display: "flex",
  justifyContent: "space-between",
  paddingBlock: space[4],
  paddingInline: space[16],
  borderBottom: `1px solid ${vars.color.border}`,
});
