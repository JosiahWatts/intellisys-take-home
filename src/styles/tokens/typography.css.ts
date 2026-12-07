import { style } from "@vanilla-extract/css";
import { rem } from "./units";

export const fonts = {
  serif: "Newsreader Variable, Georgia, serif",
  sans: "DM Sans Variable, system-ui, sans-serif",
};

export const fontSize = {
  xs: rem(13),
  sm: rem(14),
  md: rem(15),
  base: rem(16),
  lg: rem(18),
  xl: rem(22),
  "2xl": rem(26),
  "3xl": rem(30),
  "4xl": rem(44),
} as const;

export const typography = {
  display: style({
    fontFamily: fonts.serif,
    fontSize: fontSize["4xl"],
    fontWeight: 600,
    lineHeight: 1.1,
    letterSpacing: "-0.01em",
  }),

  pageTitle: style({
    fontFamily: fonts.serif,
    fontSize: fontSize["3xl"],
    fontWeight: 600,
    lineHeight: 1.15,
  }),

  articleTitle: style({
    fontFamily: fonts.serif,
    fontSize: fontSize["2xl"],
    fontWeight: 600,
    lineHeight: 1.2,
  }),

  compactTitle: style({
    fontFamily: fonts.serif,
    fontSize: fontSize.xl,
    fontWeight: 600,
    lineHeight: 1.25,
  }),

  lead: style({
    fontFamily: fonts.sans,
    fontSize: fontSize.lg,
    fontWeight: 400,
    lineHeight: 1.5,
  }),

  body: style({
    fontFamily: fonts.sans,
    fontSize: fontSize.base,
    fontWeight: 400,
    lineHeight: 1.5,
  }),

  control: style({
    fontFamily: fonts.sans,
    fontSize: fontSize.sm,
    fontWeight: 500,
    lineHeight: 1.1,
  }),

  metadata: style({
    fontFamily: fonts.sans,
    fontSize: fontSize.xs,
    fontWeight: 400,
  }),

  eyebrow: style({
    fontFamily: fonts.sans,
    fontSize: fontSize.xs,
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  }),
};
