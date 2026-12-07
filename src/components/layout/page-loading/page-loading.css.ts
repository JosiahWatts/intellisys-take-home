import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";

export const pageLoading = style({
  display: "flex",
  justifyContent: "center",
  paddingBlock: space[16],
});
