import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";
import { fontSize, typography } from "#/styles/tokens/typography.css";

export const searchResultsTitle = style([
  typography.pageTitle,
  {
    color: vars.color.text,
  },
]);

export const loadMore = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: space[3],
  paddingBlock: space[8],
});

export const loadMoreError = style({
  color: vars.color.danger,
  fontSize: fontSize.sm,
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
