import { Logo } from "../logo/logo";
import { footer } from "./footer.css";

export function Footer() {
  return (
    <footer className={footer}>
      <Logo size="sm" />
      <span>Made by Josiah Watts</span>
    </footer>
  );
}
