// lib/calcAmount.js
// Same formula as the server. Used only to SHOW the total in the booking modal.
// The real amount is always calculated again on the server.
export default function calcAmount({ rentalType, rentalPrice, startDate, endDate, quantity }) {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const days = Math.round((new Date(endDate) - new Date(startDate)) / MS_PER_DAY) + 1; // both days count

  let units = days;
  if (rentalType === "Weekly") units = Math.ceil(days / 7);
  if (rentalType === "Monthly") units = Math.ceil(days / 30);

  return { days, units, total: units * rentalPrice * quantity };
}