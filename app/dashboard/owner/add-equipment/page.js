// app/dashboard/owner/add-equipment/page.js
"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import PageHeader from "@/components/dashboard/PageHeader";
import EquipmentForm from "@/components/dashboard/EquipmentForm";

export default function AddEquipmentPage() {
  const router = useRouter();

  const add = async (data) => {
    // The server sets status "pending" and fills the owner info
    await api.post("/equipment", data);
    toast.success("Equipment added! It will go live after admin approval.");
    router.push("/dashboard/owner/my-equipment");
  };

  return (
    <>
      <PageHeader title="Add Equipment" subtitle="List your equipment for rent." />
      <EquipmentForm submitLabel="Add Equipment" onSubmit={add} />
    </>
  );
}