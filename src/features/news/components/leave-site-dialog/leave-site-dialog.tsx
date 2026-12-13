import { AlertDialog } from "#/components/ui/alert-dialog/alert-dialog";
import { button } from "#/components/ui/button/button.css";
import { Icon } from "#/components/ui/icon/icon";
import { visuallyHidden } from "#/styles/utilities.css";
import { useVisitedStore } from "../../stores/visited-store";
import { getDomain } from "../../utils/get-domain";
import { leaveSiteDialogHandle } from "./leave-site-dialog-handle";

export function LeaveSiteDialog() {
  const markVisited = useVisitedStore((state) => state.markVisited);

  return (
    <AlertDialog.Root handle={leaveSiteDialogHandle}>
      {({ payload: url }) => {
        if (!url) return null;

        const destination = getDomain(url);

        return (
          <AlertDialog.Content>
            <AlertDialog.Title>You’re leaving NewsRoom</AlertDialog.Title>
            <AlertDialog.Description>
              You’re about to open an article on{" "}
              {destination ? <strong>{destination}</strong> : "another site"}. NewsRoom doesn’t
              control content on other sites.
            </AlertDialog.Description>

            <AlertDialog.Actions>
              <AlertDialog.Close className={button({ variant: "outline" })}>
                Stay here
              </AlertDialog.Close>
              <a
                className={button({ variant: "primary" })}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  markVisited(url);
                  leaveSiteDialogHandle.close();
                }}
              >
                Continue to site
                <Icon type="external" size={14} />
                <span className={visuallyHidden}> (opens in a new tab)</span>
              </a>
            </AlertDialog.Actions>
          </AlertDialog.Content>
        );
      }}
    </AlertDialog.Root>
  );
}
