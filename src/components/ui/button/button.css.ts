import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize } from "#/styles/tokens/typography.css";

export const button = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: space[1],
    fontFamily: "inherit",
    cursor: "pointer",
    selectors: {
      "&:focus-visible": {
        outline: `${shape.focus.width} ${shape.focus.style} ${vars.color.text}`,
        outlineOffset: shape.focus.offset,
      },
    },
  },

  variants: {
    variant: {
      link: {
        fontSize: fontSize.sm,
        fontWeight: 600,
        color: vars.color.primary,
        textDecoration: "underline",
        textUnderlineOffset: "0.2em",
        selectors: {
          "&:hover": {
            color: vars.color.primaryStrong,
          },
        },
      },
    },
  },

  defaultVariants: {
    variant: "link",
  },
});

export type ButtonVariants = NonNullable<RecipeVariants<typeof button>>;
