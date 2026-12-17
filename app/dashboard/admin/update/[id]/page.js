// app/dashboard/admin/update/[id]/page.js
"use client";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import PageHeader from "@/components/dashboard/PageHeader";
import EquipmentForm from "@/components/dashboard/EquipmentForm";
import Loader from "@/components/common/Loader";

export default function AdminUpdateEquipmentPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: item, loading, error } = useApiData(`/equipment/${id}`);

  const update = async (data) => {
    // The server lets an admin update any equipment
    await api.patch(`/equipment/${id}`, data);
    toast.success("Equipment updated");
    router.push("/dashboard/admin/equipment");
  };

  return (
    <>
      <PageHeader title="Update Equipment" subtitle="Edit any listing on the platform." />
      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load this equipment.</p>}
      {item && <EquipmentForm initial={item} submitLabel="Save Changes" onSubmit={update} showMeta={false} />}
    </>
  );
}