import { globalStyle, style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { typography } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const backdrop = style({
  position: "fixed",
  inset: 0,
  background: vars.color.backdrop,
  transition: "opacity 150ms ease",
  selectors: {
    "&[data-starting-style], &[data-ending-style]": {
      opacity: 0,
    },
  },
  "@media": {
    [media.reducedMotion]: {
      transition: "none",
    },
  },
});

export const popup = style({
  position: "fixed",
  top: "50%",
  left: "50%",
  width: `min(${rem(460)}, calc(100% - ${space[8]}))`,
  padding: space[6],
  borderRadius: shape.radius.lg,
  background: vars.color.surface,
  boxShadow: shape.shadow.dialog,
  transform: "translate(-50%, -50%)",
  transition: "opacity 150ms ease, transform 150ms ease",
  selectors: {
    "&[data-starting-style], &[data-ending-style]": {
      opacity: 0,
      transform: "translate(-50%, -50%) scale(0.96)",
    },
  },
  "@media": {
    [media.reducedMotion]: {
      transition: "none",
    },
  },
});

export const title = style([typography.compactTitle, { color: vars.color.text }]);

export const description = style([
  typography.body,
  {
    marginTop: space[3],
    color: vars.color.textBody,
  },
]);

globalStyle(`${description} strong`, {
  color: vars.color.text,
});

export const actions = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",
  gap: space[3],
  marginTop: space[6],
});
