import { keyframes, style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { vars } from "#/styles/tokens/theme.css";
import { rem } from "#/styles/tokens/units";

const spin = keyframes({
  to: { transform: "rotate(360deg)" },
});

export const spinner = style({
  display: "inline-block",
  width: rem(36),
  height: rem(36),
  border: `3px solid ${vars.color.border}`,
  borderTopColor: vars.color.primary,
  borderRadius: "50%",
  animation: `${spin} 0.8s linear infinite`,
  "@media": {
    [media.reducedMotion]: {
      animationDuration: "2.4s",
    },
  },
});
