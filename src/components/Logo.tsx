import { useState } from "react";

/**
 * ZION logo. Drop the official file at /public/zion-logo.png (see LOGO_SRC).
 * Until it exists, a plain text wordmark is shown as a stand-in.
 */
export const LOGO_SRC = "/zion-logo.png";

export default function Logo({ className = "" }: { className?: string }) {
  const [missing, setMissing] = useState(false);
  if (!missing) {
    return <img src={LOGO_SRC} alt="ZION" className={className} onError={() => setMissing(true)} />;
  }
  return (
    <span className={`font-extrabold leading-none tracking-tight text-zion ${className}`} role="img" aria-label="ZION">
      ZION
    </span>
  );
}
