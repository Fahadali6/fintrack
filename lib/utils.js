/**
 * Format a number as Pakistani Rupees (PKR).
 * Always formats the absolute value — caller adds sign if needed.
 */
export function formatPKR(n) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(Math.abs(n));
}

/**
 * Format a date string for display.
 * @param {string} dateStr  - ISO date string e.g. "2026-04-01"
 * @param {boolean} showYear - whether to include the year
 */
export function formatDate(dateStr, showYear = false) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: showYear ? 'numeric' : undefined,
  });
}
