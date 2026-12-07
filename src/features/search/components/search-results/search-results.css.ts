import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { typography } from "#/styles/tokens/typography.css";

export const searchResultsTitle = style([
  typography.pageTitle,
  {
    color: vars.color.text,
    paddingBlockEnd: space[4],
    borderBottom: `1px solid ${vars.color.border}`,
  },
]);
