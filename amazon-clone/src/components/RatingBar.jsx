import React from "react";

/**
 * Single horizontal rating bar row (e.g. "5 ★ ████░░ 62%").
 */
export default function RatingBar({ label, pct }) {
  return (
    <div className="rating-bar">
      <span style={{ width: 14, textAlign: "right" }}>{label}</span>
      <span>★</span>
      <div className="rating-bar-bg">
        <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span>{pct}%</span>
    </div>
  );
}
