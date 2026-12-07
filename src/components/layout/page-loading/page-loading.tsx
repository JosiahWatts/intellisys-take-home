import { Spinner } from "#/components/ui/spinner/spinner";
import { pageLoading } from "./page-loading.css";

export function PageLoading() {
  return (
    <div className={pageLoading}>
      <Spinner label="Loading news" />
    </div>
  );
}
