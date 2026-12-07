import { style } from "@vanilla-extract/css";
import { space } from "./tokens/space.css";

export const app = style({
  display: "flex",
  flexDirection: "column",
  minHeight: "100dvh",
});

export const main = style({
  flex: "1 0 auto",
  minWidth: 0,
  padding: space[4],
});

export const content = style({
  width: `min(50rem, calc(100% - ${space[8]}))`,
  marginInline: "auto",
  paddingBlock: space[4],
});
