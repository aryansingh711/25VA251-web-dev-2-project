/**
 * Format a number as Indian Rupee currency string
 */
export const fmt = (n) => "₹" + n.toLocaleString("en-IN");

/**
 * Calculate discount percentage between old and new price
 */
export const calcDiscount = (price, old) =>
  old > price ? Math.round((1 - price / old) * 100) : 0;
