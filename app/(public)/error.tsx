"use client";

import { useEffect } from "react";

import { ErrorContent } from "@/components/shared/error-content";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <div className="wrap ref-page">
      <ErrorContent onRetry={reset} />
    </div>
  );
}
