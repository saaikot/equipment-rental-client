// app/dashboard/owner/my-equipment/page.js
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

export default function MyEquipmentPage() {
  const { data, loading, error } = useApiData("/equipment/mine");
  const [removed, setRemoved] = useState([]); // deleted rows disappear right away

  const rows = (data || []).filter((item) => !removed.includes(item._id));

  const remove = async (id) => {
    const answer = await Swal.fire({
      title: "Delete this equipment?",
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });
    if (!answer.isConfirmed) return;

    try {
      await api.delete(`/equipment/${id}`); // the server checks that this equipment is yours
      setRemoved((list) => [...list, id]);
      toast.success("Equipment deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete");
    }
  };

  return (
    <>
      <PageHeader title="My Equipment" subtitle="Everything you have listed for rent." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load your equipment.</p>}

      {data && rows.length === 0 && (
        <EmptyState title="No equipment yet" text="Add your first item to start earning.">
          <Link href="/dashboard/owner/add-equipment" className="btn btn-primary">Add Equipment</Link>
        </EmptyState>
      )}

      {rows.length > 0 && (
        <TableCard>
          <thead>
            <tr>
              <th>Equipment Name</th>
              <th>Category</th>
              <th>Rental Price</th>
              <th>Available Quantity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <SafeImage src={item.image} alt={item.name} className="h-12 w-16 rounded-lg object-cover" />
                    <span className="font-semibold">{item.name}</span>
                  </div>
                </td>
                <td>{item.category}</td>
                <td>{formatMoney(item.rentalPrice)} / {item.rentalType}</td>
                <td>{item.availableQuantity}</td>
                <td><StatusBadge status={item.status} /></td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/equipment/${item._id}`} className="btn btn-sm btn-outline">View Details</Link>
                    <Link href={`/dashboard/owner/update/${item._id}`} className="btn btn-sm btn-primary">Update</Link>
                    <button onClick={() => remove(item._id)} className="btn btn-sm btn-outline btn-error">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      )}
    </>
  );
}