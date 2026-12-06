import { style } from "@vanilla-extract/css";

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
});

export const content = style({
  width: "min(50rem, calc(100% - 2rem))",
  marginInline: "auto",
  paddingBlock: "1rem",
});
