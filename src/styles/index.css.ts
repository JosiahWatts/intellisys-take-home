import { style } from "@vanilla-extract/css";
import { space } from "./tokens/space.css";

export const app = style({
  display: "flex",
  flexDirection: "column",
  height: "100dvh",
  overflow: "hidden",
});

export const main = style({
  flex: "1 1 0",
  minHeight: 0,
  minWidth: 0,
  overflowY: "auto",
  overscrollBehavior: "contain",
  padding: space[4],
});

export const content = style({
  width: `min(50rem, calc(100% - ${space[8]}))`,
  marginInline: "auto",
  paddingBlock: space[4],
});
