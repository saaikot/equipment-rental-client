// app/dashboard/customer/favorites/page.js
"use client";
import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import PageHeader from "@/components/dashboard/PageHeader";
import TableCard from "@/components/dashboard/TableCard";
import EmptyState from "@/components/dashboard/EmptyState";
import Loader from "@/components/common/Loader";
import SafeImage from "@/components/common/SafeImage";
import { formatMoney } from "@/lib/format";

export default function FavoritesPage() {
  const { data, loading, error } = useApiData("/favorites");
  // Removed rows disappear right away, without reloading the list
  const [removed, setRemoved] = useState([]);

  const rows = (data || []).filter((f) => !removed.includes(f.equipment._id));

  const removeFavorite = async (equipmentId) => {
    // Ask before deleting
    const answer = await Swal.fire({
      title: "Remove from favorites?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, remove",
    });
    if (!answer.isConfirmed) return;

    try {
      await api.delete(`/favorites/${equipmentId}`);
      setRemoved((list) => [...list, equipmentId]);
      toast.success("Removed from favorites");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not remove");
    }
  };

  return (
    <>
      <PageHeader title="Favorites" subtitle="Equipment you saved for later." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load your favorites.</p>}

      {data && rows.length === 0 && (
        <EmptyState title="No favorites yet" text="Tap Add to Favorites on any equipment page.">
          <Link href="/equipment" className="btn btn-primary">Browse equipment</Link>
        </EmptyState>
      )}

      {rows.length > 0 && (
        <TableCard>
          <thead>
            <tr>
              <th>Equipment</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ _id, equipment: e }) => (
              <tr key={_id}>
                <td>
                  <div className="flex items-center gap-3">
                    <SafeImage src={e.image} alt={e.name} className="h-12 w-16 rounded-lg object-cover" />
                    <span className="font-semibold">{e.name}</span>
                  </div>
                </td>
                <td>{e.category}</td>
                <td>{formatMoney(e.rentalPrice)} / {e.rentalType}</td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/equipment/${e._id}`} className="btn btn-primary btn-sm">View Details</Link>
                    <button onClick={() => removeFavorite(e._id)} className="btn btn-outline btn-error btn-sm">
                      Remove
                    </button>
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