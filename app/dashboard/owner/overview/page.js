// app/dashboard/owner/overview/page.js
"use client";
import { FaBoxesStacked, FaCircleCheck, FaDollarSign } from "react-icons/fa6";
import useApiData from "@/lib/useApiData";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import MonthlyChart from "@/components/dashboard/MonthlyChart";
import Loader from "@/components/common/Loader";
import { formatMoney } from "@/lib/format";

export default function OwnerOverviewPage() {
  // The server calculates these numbers from this owner's equipment, bookings and payments
  const { data, loading, error } = useApiData("/analytics/owner");

  return (
    <>
      <PageHeader title="Overview" subtitle="How your rental business is doing." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load analytics.</p>}

      {data && (
        <div className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard icon={FaBoxesStacked} label="Total Listed Equipment" value={data.totalEquipment} />
            <StatCard icon={FaCircleCheck} label="Completed Rentals" value={data.completedRentals} />
            <StatCard icon={FaDollarSign} label="Total Earnings" value={formatMoney(data.totalEarnings)} />
          </div>

          <MonthlyChart data={data.monthly} dataKey="earnings" title="Monthly Earnings ($)" />
        </div>
      )}
    </>
  );
}