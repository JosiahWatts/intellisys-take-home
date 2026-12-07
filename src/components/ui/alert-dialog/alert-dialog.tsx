import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";
import * as styles from "./alert-dialog.css";

type WithClassName<Props> = Omit<Props, "className"> & { className?: string };

interface ContentProps {
  children: ReactNode;
  className?: string;
}

function Content({ children, className }: ContentProps) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className={styles.backdrop} />
      <BaseAlertDialog.Popup className={clsx(styles.popup, className)}>
        {children}
      </BaseAlertDialog.Popup>
    </BaseAlertDialog.Portal>
  );
}

function Title({
  className,
  ...props
}: WithClassName<ComponentProps<typeof BaseAlertDialog.Title>>) {
  return <BaseAlertDialog.Title className={clsx(styles.title, className)} {...props} />;
}

function Description({
  className,
  ...props
}: WithClassName<ComponentProps<typeof BaseAlertDialog.Description>>) {
  return <BaseAlertDialog.Description className={clsx(styles.description, className)} {...props} />;
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx(styles.actions, className)} {...props} />;
}

export const AlertDialog = {
  Root: BaseAlertDialog.Root,
  Close: BaseAlertDialog.Close,
  createHandle: BaseAlertDialog.createHandle,
  Content,
  Title,
  Description,
  Actions,
};
