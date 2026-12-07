import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize, fonts } from "#/styles/tokens/typography.css";

export const logo = recipe({
  base: {
    fontFamily: fonts.serif,
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1,
    color: vars.color.text,
  },
  variants: {
    size: {
      lg: { fontSize: fontSize["3xl"] },
      sm: { fontSize: fontSize.xl },
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

export const logoAccent = style({
  color: vars.color.primary,
});
