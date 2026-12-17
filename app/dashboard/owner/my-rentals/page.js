// app/dashboard/owner/my-rentals/page.js
"use client";
import PageHeader from "@/components/dashboard/PageHeader";
import TableCard from "@/components/dashboard/TableCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import EmptyState from "@/components/dashboard/EmptyState";
import Loader from "@/components/common/Loader";
import SafeImage from "@/components/common/SafeImage";
import useApiData from "@/lib/useApiData";
import { formatDate, formatMoney } from "@/lib/format";

export default function OwnerRentalsPage() {
  // Paid bookings of this owner's equipment
  const { data, loading, error } = useApiData("/bookings/owner");

  return (
    <>
      <PageHeader title="My Equipment Rental" subtitle="Customers who rented your equipment." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load rentals.</p>}

      {data?.length === 0 && (
        <EmptyState title="No rentals yet" text="Paid bookings of your equipment will appear here." />
      )}

      {data?.length > 0 && (
        <TableCard>
          <thead>
            <tr>
              <th>Customer Information</th>
              <th>Equipment Information</th>
              <th>Rental Duration</th>
              <th>Required Quantity</th>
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
                  <p className="text-xs opacity-70">{b.phone}</p>
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <SafeImage src={b.equipmentImage} alt={b.equipmentName} className="h-10 w-14 rounded-lg object-cover" />
                    <span className="font-semibold">{b.equipmentName}</span>
                  </div>
                </td>
                <td className="whitespace-nowrap">{formatDate(b.startDate)} - {formatDate(b.endDate)}</td>
                <td>{b.quantity}</td>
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