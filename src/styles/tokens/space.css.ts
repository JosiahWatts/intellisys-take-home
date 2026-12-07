import { rem } from "./units";

/**
 * 4px spacing scale; each key is a multiple of 4px.
 * e.g. space[1] = 4px, space[4] = 16px, space[8] = 32px
 */
export const space = {
  0: "0",
  1: rem(4),
  2: rem(8),
  3: rem(12),
  4: rem(16),
  5: rem(20),
  6: rem(24),
  8: rem(32),
  10: rem(40),
  12: rem(48),
  16: rem(64),
  20: rem(80),
} as const;
