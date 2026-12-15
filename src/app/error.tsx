"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="interior">
      <div className="section-container">
        <h1 className="interior__title">Something went wrong</h1>
        <p className="interior__lede">The page could not be displayed. You can try again.</p>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button type="button" className="btn btn--solid" onClick={reset}>
            Try again
          </button>
          <a className="btn btn--outline" href="/">
            Back to home
          </a>
        </div>
      </div>
    </main>
  );
}
