import { style } from "@vanilla-extract/css";
import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const button = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space[2],
    margin: 0,
    border: "1px solid transparent",
    background: "transparent",
    fontFamily: "inherit",
    cursor: "pointer",
    selectors: {
      "&:focus-visible": {
        outline: `${shape.focus.width} ${shape.focus.style} ${vars.color.text}`,
        outlineOffset: shape.focus.offset,
      },
      "&[data-disabled]": {
        opacity: 0.6,
        cursor: "not-allowed",
      },
    },
  },

  variants: {
    variant: {
      primary: {
        height: rem(36),
        paddingInline: space[5],
        borderRadius: shape.radius.md,
        borderColor: vars.color.primary,
        background: vars.color.primary,
        color: vars.color.textOnPrimary,
        fontSize: fontSize.sm,
        fontWeight: 500,
        selectors: {
          "&:hover:not([data-disabled])": {
            borderColor: vars.color.primaryHover,
            background: vars.color.primaryHover,
          },
        },
      },

      outline: {
        height: rem(36),
        paddingInline: space[5],
        borderRadius: shape.radius.md,
        borderColor: vars.color.primary,
        background: vars.color.surface,
        color: vars.color.primary,
        fontSize: fontSize.sm,
        fontWeight: 500,
        selectors: {
          "&:hover:not([data-disabled])": {
            background: vars.color.primaryTint,
          },
        },
      },

      ghost: {
        height: rem(44),
        paddingInline: space[3],
        borderRadius: shape.radius.md,
        color: vars.color.textBody,
        fontSize: fontSize.sm,
        selectors: {
          "&:hover:not([data-disabled])": {
            background: vars.color.surfaceHover,
          },
        },
      },

      link: {
        gap: space[1],
        padding: 0,
        border: 0,
        color: vars.color.primary,
        fontSize: fontSize.sm,
        fontWeight: 600,
        textDecoration: "underline",
        textUnderlineOffset: "0.2em",
        selectors: {
          "&:hover:not([data-disabled])": {
            color: vars.color.primaryHover,
          },
        },
      },
    },
  },

  defaultVariants: {
    variant: "primary",
  },
});

export type ButtonVariants = NonNullable<RecipeVariants<typeof button>>;

export const buttonIcon = style({
  display: "inline-flex",
  flexShrink: 0,
});
