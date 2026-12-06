import { style } from "@vanilla-extract/css";

export const fonts = {
  serif: "Newsreader Variable, Georgia, serif",
  sans: "DM Sans Variable, system-ui, sans-serif",
};

export const typography = {
  display: style({
    fontFamily: fonts.serif,
    fontSize: "44px",
    fontWeight: 600,
    lineHeight: 1.1,
    letterSpacing: "-0.01em",
  }),

  pageTitle: style({
    fontFamily: fonts.serif,
    fontSize: "30px",
    fontWeight: 600,
    lineHeight: 1.15,
  }),

  articleTitle: style({
    fontFamily: fonts.serif,
    fontSize: "26px",
    fontWeight: 600,
    lineHeight: 1.2,
  }),

  compactTitle: style({
    fontFamily: fonts.serif,
    fontSize: "22px",
    fontWeight: 600,
    lineHeight: 1.25,
  }),

  lead: style({
    fontFamily: fonts.sans,
    fontSize: "18px",
    fontWeight: 400,
    lineHeight: 1.5,
  }),

  body: style({
    fontFamily: fonts.sans,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: 1.5,
  }),

  control: style({
    fontFamily: fonts.sans,
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: 1.1,
  }),

  metadata: style({
    fontFamily: fonts.sans,
    fontSize: "13px",
    fontWeight: 400,
  }),

  eyebrow: style({
    fontFamily: fonts.sans,
    fontSize: "13px",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  }),
};
