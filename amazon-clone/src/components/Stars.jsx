import React from "react";

/**
 * Renders a star rating display (★ ½ ☆) with the numeric value.
 */
export default function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;

  return (
    <span className="stars">
      {[...Array(5)].map((_, i) =>
        i < full ? "★" : i === full && half ? "½" : "☆"
      )}
      {" "}
      <strong>{rating}</strong>
    </span>
  );
}
