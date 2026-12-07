import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { typography } from "#/styles/tokens/typography.css";
import { rem } from "#/styles/tokens/units";

export const statusMessage = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingBlock: space[16],
  textAlign: "center",
});

export const statusMessageIcon = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: rem(56),
    height: rem(56),
    borderRadius: "50%",
  },
  variants: {
    tone: {
      default: {
        background: vars.color.primaryWash,
        color: vars.color.primary,
      },
      danger: {
        background: vars.color.dangerWash,
        color: vars.color.danger,
      },
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export const statusMessageTitle = style([
  typography.pageTitle,
  {
    marginTop: space[5],
    color: vars.color.text,
  },
]);

export const statusMessageDescription = style([
  typography.body,
  {
    marginTop: space[2],
    color: vars.color.textBody,
  },
]);

export const statusMessageAction = style({
  marginTop: space[5],
});
