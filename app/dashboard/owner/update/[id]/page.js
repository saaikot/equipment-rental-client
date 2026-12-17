// app/dashboard/owner/update/[id]/page.js
"use client";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import PageHeader from "@/components/dashboard/PageHeader";
import EquipmentForm from "@/components/dashboard/EquipmentForm";
import Loader from "@/components/common/Loader";

export default function UpdateEquipmentPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: item, loading, error } = useApiData(`/equipment/${id}`);

  const update = async (data) => {
    // The server only lets an owner update their own equipment
    await api.patch(`/equipment/${id}`, data);
    toast.success("Equipment updated");
    router.push("/dashboard/owner/my-equipment");
  };

  return (
    <>
      <PageHeader title="Update Equipment" subtitle="Change the details of your listing." />
      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load this equipment.</p>}
      {/* The form is shown only after the data is loaded, so it starts with the real values */}
      {item && <EquipmentForm initial={item} submitLabel="Save Changes" onSubmit={update} />}
    </>
  );
}