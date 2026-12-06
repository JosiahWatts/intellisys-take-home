import { style } from "@vanilla-extract/css";
import { vars } from "#/styles/tokens/theme.css";

export const articleListItem = style({
  selectors: {
    "&:not(:last-child)": {
      borderBottom: `1px solid ${vars.color.border}`,
    },
  },
});
