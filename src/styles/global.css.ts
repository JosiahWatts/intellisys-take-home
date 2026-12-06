import { globalStyle } from "@vanilla-extract/css";
import "./reset.css";

globalStyle("body", {
  margin: 0,
  fontFamily: "system-ui, sans-serif",
});

globalStyle("main", {
  width: "min(42rem, calc(100% - 2rem))",
  margin: "4rem auto",
});
