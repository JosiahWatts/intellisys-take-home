import type { ReactNode } from "react";
import { Icon, type IconType } from "../icon/icon";
import {
  statusMessage,
  statusMessageAction,
  statusMessageDescription,
  statusMessageIcon,
  statusMessageTitle,
} from "./status-message.css";

export interface StatusMessageProps {
  icon: IconType;
  title: ReactNode;
  description?: ReactNode;
  tone?: "default" | "danger";
  role?: "alert" | "status";
  children?: ReactNode;
}

/** Full-page message for empty, no-result and error states. Its title is the page heading. */
export function StatusMessage({
  icon,
  title,
  description,
  tone,
  role,
  children,
}: StatusMessageProps) {
  return (
    <div role={role} className={statusMessage}>
      <span className={statusMessageIcon({ tone })}>
        <Icon type={icon} size={26} strokeWidth={2} />
      </span>
      <h1 className={statusMessageTitle}>{title}</h1>
      {description && <p className={statusMessageDescription}>{description}</p>}
      {children && <div className={statusMessageAction}>{children}</div>}
    </div>
  );
}
