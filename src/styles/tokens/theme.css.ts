import { createTheme, createThemeContract } from "@vanilla-extract/css";
import { palette } from "./palette.css";

export const vars = createThemeContract({
  color: {
    background: null,
    surface: null,

    text: null,
    textBody: null,
    textMuted: null,

    primary: null,
    border: null,
    danger: null,
  },
});

export const lightTheme = createTheme(vars, {
  color: {
    background: palette.cream[100],
    surface: palette.cream[50],

    text: palette.gray[900],
    textBody: palette.slate[600],
    textMuted: palette.slate[500],

    primary: palette.blue[600],
    border: palette.cream[300],
    danger: palette.red[700],
  },
});
