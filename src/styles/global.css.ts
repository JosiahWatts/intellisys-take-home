import { assignVars, globalStyle } from "@vanilla-extract/css";
import { shape } from "./tokens/shape.css";
import { darkTheme, lightTheme, vars } from "./tokens/theme.css";
import { fonts } from "./tokens/typography.css";

globalStyle("html, body", {
  margin: 0,
});

globalStyle(":root", {
  colorScheme: "light dark",
  vars: assignVars(vars, lightTheme),
  "@media": {
    "(prefers-color-scheme: dark)": {
      vars: assignVars(vars, darkTheme),
    },
  },
});

globalStyle("body", {
  position: "relative",
  fontFamily: fonts.sans,
  background: vars.color.background,
  color: vars.color.textBody,
});

globalStyle("#app", {
  isolation: "isolate",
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
