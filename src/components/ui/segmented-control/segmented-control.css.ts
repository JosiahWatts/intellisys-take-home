import { style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const segmentedControl = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: space[3],
});

export const segmentedControlLabel = style({
  color: vars.color.textMuted,
  fontSize: fontSize.sm,
  fontWeight: 500,
});

export const segmentedControlGroup = style({
  display: "inline-flex",
  border: `1px solid ${vars.color.borderInteractive}`,
  borderRadius: shape.radius.md,
  background: vars.color.surface,
  overflow: "hidden",
});

export const segmentedControlOption = style({
  display: "inline-flex",
  alignItems: "center",
  height: rem(34),
  paddingInline: space[3],
  color: vars.color.textBody,
  fontSize: fontSize.sm,
  fontWeight: 500,
  cursor: "pointer",
  userSelect: "none",
  "@media": {
    [media.touch]: {
      height: rem(44),
    },
  },
  selectors: {
    "& + &": {
      borderInlineStart: `1px solid ${vars.color.borderInteractive}`,
    },
    "&:hover:not([data-checked])": {
      background: vars.color.surfaceHover,
    },
    "&[data-checked]": {
      background: vars.color.primaryTint,
      color: vars.color.primaryHover,
      fontWeight: 600,
    },
    "&:focus-visible": {
      outline: `${shape.focus.width} ${shape.focus.style} ${vars.color.text}`,
      outlineOffset: `calc(${shape.focus.width} * -1)`,
    },
  },
});
