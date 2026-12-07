import { style } from "@vanilla-extract/css";
import { space } from "#/styles/tokens/space.css";

export const readMoreLink = style({
  marginTop: space[3],
  selectors: {
    // Stretches the link over the nearest positioned ancestor (the card) so the whole card is clickable.
    "&::after": {
      content: '""',
      position: "absolute",
      inset: 0,
    },
  },
});
