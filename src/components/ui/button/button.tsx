import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";
import type { ReactNode } from "react";
import { type ButtonVariants, button, buttonIcon } from "./button.css";

export interface ButtonProps extends Omit<BaseButton.Props, "className"> {
  variant?: ButtonVariants["variant"];
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

export function Button({
  variant,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <BaseButton className={clsx(button({ variant }), className)} {...props}>
      {leftIcon && (
        <span className={buttonIcon} aria-hidden="true">
          {leftIcon}
        </span>
      )}
      {children}
      {rightIcon && (
        <span className={buttonIcon} aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </BaseButton>
  );
}
