import React, { useEffect } from "react";

/**
 * Auto-dismissing notification toast (bottom-center).
 * Calls onDone after 2.5 seconds.
 */
export default function Toast({ msg, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);

  return <div className="toast">✅ {msg}</div>;
}
