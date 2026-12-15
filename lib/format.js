// lib/format.js
// Shared formatting helpers so every table shows dates and money the same way.
export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "-";

export const formatMoney = (amount) => `$${Number(amount || 0).toLocaleString()}`;