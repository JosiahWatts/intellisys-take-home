import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "#/components/ui/button/button";
import { StatusMessage } from "#/components/ui/status-message/status-message";

export function PageError() {
  const router = useRouter();
  const queryErrorResetBoundary = useQueryErrorResetBoundary();

  // Clear React Query's error state so the retried loader can fetch again.
  useEffect(() => {
    queryErrorResetBoundary.reset();
  }, [queryErrorResetBoundary]);

  return (
    <StatusMessage
      icon="alert"
      tone="danger"
      role="alert"
      title="Something went wrong"
      description="We couldn’t load the news. Check your connection and try again."
    >
      <Button variant="outline" onClick={() => router.invalidate()}>
        Try again
      </Button>
    </StatusMessage>
  );
}
