import { globalStyle } from "@vanilla-extract/css";
import "./reset.css";

globalStyle("html, body, #app", {
  height: "100%",
  margin: 0,
});

globalStyle("body", {
  fontFamily: "system-ui, sans-serif",
  overflow: "hidden",
});

globalStyle("header", {
  flex: "0 0 auto",
  display: "flex",
  justifyContent: "space-between",
  padding: "1rem 4rem",
  borderBottom: "1px solid gainsboro",
});

globalStyle("footer", {
  flex: "0 0 auto",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: "60px",
  padding: "0 4rem",
  borderTop: "1px solid gainsboro",
});
