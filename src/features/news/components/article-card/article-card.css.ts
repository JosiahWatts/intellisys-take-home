import { style } from "@vanilla-extract/css";
import { shape } from "#/styles/tokens/shape.css";
import { space } from "#/styles/tokens/space.css";
import { vars } from "#/styles/tokens/theme.css";

export const articleCard = style({
  display: "flex",
  alignItems: "center",
  paddingBlock: space[4],
  gap: space[8],
});

export const articleCardTitle = style({
  color: vars.color.text,
});

export const articleCardImage = style({
  flexShrink: 0,
  aspectRatio: "3/2",
  borderRadius: shape.radius.sm,
  height: 150,
  width: "auto",
  objectFit: "cover",
});
