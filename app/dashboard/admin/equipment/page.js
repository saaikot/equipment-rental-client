// app/dashboard/admin/equipment/page.js
"use client";
import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import PageHeader from "@/components/dashboard/PageHeader";
import TableCard from "@/components/dashboard/TableCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import EmptyState from "@/components/dashboard/EmptyState";
import Loader from "@/components/common/Loader";
import SafeImage from "@/components/common/SafeImage";
import { formatMoney } from "@/lib/format";

export default function AdminEquipmentPage() {
  // The admin route returns ALL equipment (pending, approved and rejected)
  const { data, loading, error } = useApiData("/admin/equipment");
  const [statuses, setStatuses] = useState({}); // id -> new status, shown right away
  const [removed, setRemoved] = useState([]); // deleted ids
  const [filter, setFilter] = useState("all");

  const statusOf = (item) => statuses[item._id] || item.status;
  const rows = (data || [])
    .filter((item) => !removed.includes(item._id))
    .filter((item) => filter === "all" || statusOf(item) === filter);

  const setStatus = async (item, status) => {
    try {
      await api.patch(`/admin/equipment/${item._id}/status`, { status });
      setStatuses((s) => ({ ...s, [item._id]: status }));
      toast.success(`${item.name} is now ${status}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not change the status");
    }
  };

  const remove = async (item) => {
    const answer = await Swal.fire({
      title: `Delete ${item.name}?`,
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });
    if (!answer.isConfirmed) return;

    try {
      await api.delete(`/equipment/${item._id}`); // the same route owners use, admins are allowed too
      setRemoved((list) => [...list, item._id]);
      toast.success("Equipment deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete");
    }
  };

  return (
    <>
      <PageHeader title="All Equipment" subtitle="Approve or reject new listings and manage every item." />

      <div className="mb-4 flex items-center gap-3">
        <span className="text-sm opacity-70">Show:</span>
        <select className="select select-bordered select-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load equipment.</p>}
      {data && rows.length === 0 && <EmptyState title="Nothing to show" text="No equipment matches this filter." />}

      {rows.length > 0 && (
        <TableCard>
          <thead>
            <tr>
              <th>Equipment</th>
              <th>Owner</th>
              <th>Category</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => {
              const status = statusOf(item);
              return (
                <tr key={item._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImage src={item.image} alt={item.name} className="h-12 w-16 rounded-lg object-cover" />
                      <span className="font-semibold">{item.name}</span>
                    </div>
                  </td>
                  <td>
                    <p>{item.ownerName}</p>
                    <p className="text-xs opacity-70">{item.ownerEmail}</p>
                  </td>
                  <td>{item.category}</td>
                  <td>{formatMoney(item.rentalPrice)} / {item.rentalType}</td>
                  <td>{item.availableQuantity}</td>
                  <td><StatusBadge status={status} /></td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      {status !== "approved" && (
                        <button onClick={() => setStatus(item, "approved")} className="btn btn-success btn-sm">Approve</button>
                      )}
                      {status !== "rejected" && (
                        <button onClick={() => setStatus(item, "rejected")} className="btn btn-warning btn-sm">Reject</button>
                      )}
                      <Link href={`/dashboard/admin/update/${item._id}`} className="btn btn-primary btn-sm">Update</Link>
                      <button onClick={() => remove(item)} className="btn btn-outline btn-error btn-sm">Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </TableCard>
      )}
    </>
  );
}