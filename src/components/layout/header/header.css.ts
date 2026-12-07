import { style } from "@vanilla-extract/css";
import { media } from "#/styles/tokens/media.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";

export const header = style({
  position: "sticky",
  top: 0,
  zIndex: 1,
  flex: "0 0 auto",
  background: vars.color.background,
  display: "grid",
  gridTemplateColumns: "1fr minmax(0, 36rem) 1fr",
  alignItems: "center",
  gap: space[8],
  paddingBlock: space[4],
  paddingInline: space[16],
  borderBottom: `1px solid ${vars.color.border}`,
  "@media": {
    [media.mobile]: {
      gridTemplateColumns: "1fr",
      gap: space[3],
      paddingInline: space[4],
    },
  },
});

export const logoLink = style({
  justifySelf: "start",
  color: vars.color.text,
  textDecoration: "none",
});
