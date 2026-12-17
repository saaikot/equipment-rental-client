// app/dashboard/admin/overview/page.js
"use client";
import {
  FaUsers, FaBoxesStacked, FaCalendarCheck, FaHourglassHalf, FaCircleCheck, FaDollarSign,
} from "react-icons/fa6";
import useApiData from "@/lib/useApiData";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import MonthlyChart from "@/components/dashboard/MonthlyChart";
import Loader from "@/components/common/Loader";
import { formatMoney } from "@/lib/format";

export default function AdminOverviewPage() {
  // The server calculates everything from the users, equipment, bookings and payments collections
  const { data, loading, error } = useApiData("/analytics/admin");

  return (
    <>
      <PageHeader title="Overview" subtitle="How the whole platform is doing." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load analytics.</p>}

      {data && (
        <div className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard icon={FaUsers} label="Total Users" value={data.totalUsers} />
            <StatCard icon={FaBoxesStacked} label="Total Equipment" value={data.totalEquipment} />
            <StatCard icon={FaCalendarCheck} label="Total Bookings" value={data.totalBookings} />
            <StatCard icon={FaHourglassHalf} label="Pending Approvals" value={data.pendingApprovals} />
            <StatCard icon={FaCircleCheck} label="Completed Rentals" value={data.completedRentals} />
            <StatCard icon={FaDollarSign} label="Total Revenue" value={formatMoney(data.totalRevenue)} />
          </div>

          <MonthlyChart data={data.monthly} dataKey="bookings" title="Monthly Bookings" />
        </div>
      )}
    </>
  );
}