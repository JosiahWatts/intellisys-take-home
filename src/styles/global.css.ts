import { globalStyle } from "@vanilla-extract/css";
import { vars } from "./tokens/theme.css";
import { fonts } from "./tokens/typography.css";

globalStyle("html, body, #app", {
  height: "100%",
  margin: 0,
});

globalStyle("body", {
  fontFamily: fonts.sans,
  background: vars.color.background,
  color: vars.color.textBody,
  overflow: "hidden",
});

globalStyle("button, input, textarea, select", {
  color: "inherit",
});

globalStyle(":focus-visible", {
  outline: "3px solid currentColor",
  outlineOffset: "3px",
});

globalStyle("::selection", {
  background: vars.color.primary,
  color: vars.color.onPrimary,
});
