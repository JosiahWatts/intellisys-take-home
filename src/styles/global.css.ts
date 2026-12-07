import { globalStyle } from "@vanilla-extract/css";
import { shape } from "./tokens/shape.css";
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
  outline: `${shape.focus.width} ${shape.focus.style} currentColor`,
  outlineOffset: shape.focus.offset,
});

globalStyle("::selection", {
  background: vars.color.primary,
  color: vars.color.textOnPrimary,
});
