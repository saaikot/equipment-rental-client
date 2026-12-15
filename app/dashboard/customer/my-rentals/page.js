// app/dashboard/customer/my-rentals/page.js
"use client";
import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/dashboard/PageHeader";
import TableCard from "@/components/dashboard/TableCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import EmptyState from "@/components/dashboard/EmptyState";
import Pagination from "@/components/common/Pagination";
import Loader from "@/components/common/Loader";
import useApiData from "@/lib/useApiData";
import { formatDate, formatMoney } from "@/lib/format";

export default function MyRentalsPage() {
  const [page, setPage] = useState(1);
  // The server returns only this customer's bookings, 8 per page
  const { data, loading, error } = useApiData(`/bookings/my?page=${page}&limit=8`);

  return (
    <>
      <PageHeader title="My Rentals" subtitle="All the equipment you have booked." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load your rentals.</p>}

      {data?.items?.length === 0 && (
        <EmptyState title="No rentals yet" text="Book equipment and it will show up here.">
          <Link href="/equipment" className="btn btn-primary">Browse equipment</Link>
        </EmptyState>
      )}

      {data?.items?.length > 0 && (
        <>
          <TableCard>
            <thead>
              <tr>
                <th>Equipment Name</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Booking Date</th>
                <th>Total Amount</th>
                <th>Payment Status</th>
                <th>Booking Status</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((b) => (
                <tr key={b._id}>
                  <td className="font-semibold">{b.equipmentName}</td>
                  <td>{formatDate(b.startDate)}</td>
                  <td>{formatDate(b.endDate)}</td>
                  <td>{formatDate(b.createdAt)}</td>
                  <td>{formatMoney(b.totalAmount)}</td>
                  <td><StatusBadge status={b.paymentStatus} /></td>
                  <td><StatusBadge status={b.bookingStatus} /></td>
                </tr>
              ))}
            </tbody>
          </TableCard>

          <Pagination page={page} pages={data.pages} onChange={setPage} />
        </>
      )}
    </>
  );
}