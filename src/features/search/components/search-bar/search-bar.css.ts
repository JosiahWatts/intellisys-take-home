import { style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const searchForm = style({
  display: "flex",
  alignItems: "center",
  gap: space[2],
  width: "100%",
});

export const searchField = style({
  flex: 1,
  minWidth: 0,
  display: "flex",
  alignItems: "center",
  gap: space[2],
  height: rem(36),
  paddingInlineStart: space[3],
  paddingInlineEnd: space[1],
  border: `1px solid ${vars.color.borderInteractive}`,
  borderRadius: shape.radius.md,
  background: vars.color.surface,
  selectors: {
    "&:has(input:focus-visible)": {
      borderColor: vars.color.primary,
      boxShadow: `0 0 0 3px ${vars.color.primaryRing}`,
    },
  },
});

export const searchIcon = style({
  flexShrink: 0,
  color: vars.color.textMuted,
  pointerEvents: "none",
});

export const searchInput = style({
  flex: 1,
  minWidth: 0,
  alignSelf: "stretch",
  padding: 0,
  border: 0,
  background: "transparent",
  color: vars.color.text,
  fontSize: fontSize.sm,
  "@media": {
    // iOS Safari zooms the page when focusing an input under 16px.
    [media.mobile]: {
      fontSize: fontSize.base,
    },
  },
  selectors: {
    "&:focus-visible": {
      outline: "none",
    },
    "&::placeholder": {
      color: vars.color.textMuted,
      opacity: 1,
    },
    "&::-webkit-search-cancel-button": {
      WebkitAppearance: "none",
    },
  },
});

// Scoped under searchField so these overrides beat the button recipe regardless of CSS order.
export const clearButton = style({
  selectors: {
    [`${searchField} &`]: {
      flexShrink: 0,
      width: rem(28),
      height: rem(28),
      paddingInline: 0,
      borderRadius: shape.radius.sm,
    },
  },
});
