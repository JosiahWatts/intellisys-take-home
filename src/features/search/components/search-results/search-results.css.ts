import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { typography } from "#/styles/tokens/typography.css";

export const searchResultsTitle = style([
  typography.pageTitle,
  {
    color: vars.color.text,
  },
]);

export const loadMore = style({
  display: "flex",
  justifyContent: "center",
  paddingBlock: space[8],
});

export const searchResultsControls = style({
  paddingBlock: space[4],
  borderBottom: `1px solid ${vars.color.border}`,
});

export const endOfResults = style([
  typography.body,
  {
    marginTop: space[8],
    paddingBlock: space[8],
    borderTop: `1px solid ${vars.color.border}`,
    color: vars.color.textMuted,
    textAlign: "center",
    outline: "none",
  },
]);
