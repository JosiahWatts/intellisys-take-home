import { globalStyle } from "@vanilla-extract/css";

/* Box sizing rules */
globalStyle("*", {
  boxSizing: "border-box",
});

globalStyle("*::before", {
  boxSizing: "border-box",
});

globalStyle("*::after", {
  boxSizing: "border-box",
});

/* Prevent font size inflation */
globalStyle("html", {
  MozTextSizeAdjust: "none",
  WebkitTextSizeAdjust: "none",
  textSizeAdjust: "none",
});

/* Remove default margin in favour of better control in authored CSS */
globalStyle("body, h1, h2, h3, h4, p, figure, blockquote, dl, dd", {
  marginBlockEnd: 0,
});

/* Remove list styles when explicitly marked as lists */
globalStyle("ul[role='list'], ol[role='list']", {
  listStyle: "none",
});

/* Set core body defaults */
globalStyle("body", {
  minHeight: "100vh",
  lineHeight: 1.5,
});

/* Set shorter line heights on headings and interactive elements */
globalStyle("h1, h2, h3, h4, button, input, label", {
  lineHeight: 1.1,
});

/* Balance text wrapping on headings */
globalStyle("h1, h2, h3, h4", {
  textWrap: "balance",
});

/* Default link styling */
globalStyle("a:not([class])", {
  textDecorationSkipInk: "auto",
  color: "currentColor",
});

/* Make images easier to work with */
globalStyle("img, picture", {
  maxWidth: "100%",
  display: "block",
});

/* Inherit fonts for inputs and buttons */
globalStyle("input, button, textarea, select", {
  fontFamily: "inherit",
  fontSize: "inherit",
});

/* Prevent textareas without rows from being tiny */
globalStyle("textarea:not([rows])", {
  minHeight: "10em",
});

/* Add scroll margin to anchored elements */
globalStyle(":target", {
  scrollMarginBlock: "5ex",
});
