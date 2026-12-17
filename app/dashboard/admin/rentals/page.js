// app/dashboard/admin/rentals/page.js
"use client";
import PageHeader from "@/components/dashboard/PageHeader";
import TableCard from "@/components/dashboard/TableCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import EmptyState from "@/components/dashboard/EmptyState";
import Loader from "@/components/common/Loader";
import useApiData from "@/lib/useApiData";
import { formatDate, formatMoney } from "@/lib/format";

export default function AdminRentalsPage() {
  const { data, loading, error } = useApiData("/admin/bookings");

  return (
    <>
      <PageHeader title="All Rentals" subtitle="Every rental booking on the platform." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load rentals.</p>}
      {data?.length === 0 && <EmptyState title="No rentals yet" text="Bookings will appear here." />}

      {data?.length > 0 && (
        <TableCard>
          <thead>
            <tr>
              <th>Customer Information</th>
              <th>Owner Information</th>
              <th>Equipment Name</th>
              <th>Rental Duration</th>
              <th>Booking Amount</th>
              <th>Payment Status</th>
              <th>Booking Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((b) => (
              <tr key={b._id}>
                <td>
                  <p className="font-semibold">{b.customerName}</p>
                  <p className="text-xs opacity-70">{b.customerEmail}</p>
                </td>
                <td>
                  <p className="font-semibold">{b.ownerName}</p>
                  <p className="text-xs opacity-70">{b.ownerEmail}</p>
                </td>
                <td>{b.equipmentName}</td>
                <td className="whitespace-nowrap">{formatDate(b.startDate)} - {formatDate(b.endDate)}</td>
                <td>{formatMoney(b.totalAmount)}</td>
                <td><StatusBadge status={b.paymentStatus} /></td>
                <td><StatusBadge status={b.bookingStatus} /></td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      )}
    </>
  );
}