import { createThemeContract } from "@vanilla-extract/css";
import { palette } from "./palette.css";

export const vars = createThemeContract({
  color: {
    background: null,
    surface: null,
    surfaceHover: null,

    text: null,
    textBody: null,
    textMuted: null,

    primary: null,
    primaryHover: null,
    primaryRing: null,
    primaryTint: null,
    textOnPrimary: null,
    border: null,
    borderInteractive: null,
    danger: null,
    backdrop: null,
    primaryWash: null,
    dangerWash: null,
  },
});

export const lightTheme = {
  color: {
    background: palette.cream[100],
    surface: palette.cream[50],
    surfaceHover: palette.cream[200],

    text: palette.gray[900],
    textBody: palette.slate[600],
    textMuted: palette.slate[500],

    primary: palette.blue[600],
    primaryHover: palette.blue[700],
    primaryRing: palette.blue[200],
    primaryTint: palette.blue[150],
    textOnPrimary: palette.white,
    border: palette.cream[300],
    borderInteractive: palette.stone[600],
    danger: palette.red[700],
    backdrop: "rgb(17 24 39 / 0.45)",
    primaryWash: palette.blue[100],
    dangerWash: palette.red[100],
  },
};

export const darkTheme = {
  color: {
    background: palette.charcoal[900],
    surface: palette.charcoal[800],
    surfaceHover: palette.charcoal[700],

    text: palette.sand[100],
    textBody: palette.sand[300],
    textMuted: palette.sand[400],

    primary: palette.blue[300],
    primaryHover: palette.blue[250],
    primaryRing: palette.blue[800],
    primaryTint: palette.blue[900],
    textOnPrimary: palette.charcoal[900],
    border: palette.charcoal[600],
    borderInteractive: palette.stone[700],
    danger: palette.red[300],
    backdrop: "rgb(0 0 0 / 0.6)",
    primaryWash: palette.blue[950],
    dangerWash: palette.red[950],
  },
};
