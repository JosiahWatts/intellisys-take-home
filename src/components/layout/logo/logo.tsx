import { logo, logoAccent } from "./logo.css";

export interface LogoProps {
  size?: "lg" | "sm";
}

export function Logo({ size }: LogoProps) {
  return (
    <span className={logo({ size })}>
      News<span className={logoAccent}>Room</span>
    </span>
  );
}
