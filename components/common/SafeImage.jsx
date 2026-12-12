"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { uploadImage } from "@/lib/imgbb";
import SafeImage from "@/components/common/SafeImage";

export default function AddEquipmentPage() {
  const [file, setFile] = useState(null);       // the chosen image file
  const [preview, setPreview] = useState("");   // local preview before upload
  const [loading, setLoading] = useState(false);

  // Show a preview as soon as the owner picks a file
  const onFileChange = (e) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    setFile(picked);
    setPreview(URL.createObjectURL(picked));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error("Please choose an equipment image");

    const form = new FormData(e.currentTarget); // reads all other inputs by their name=""
    try {
      setLoading(true);

      // 1) Upload the image to imgbb first and get its URL
      const imageUrl = await uploadImage(file);

      // 2) Send everything to our Express server (status becomes "pending" on the server)
      await api.post("/equipment", {
        name: form.get("name"),
        description: form.get("description"),
        category: form.get("category"),
        location: form.get("location"),
        rentalPrice: form.get("rentalPrice"),
        rentalType: form.get("rentalType"),
        availableQuantity: form.get("availableQuantity"),
        condition: form.get("condition"),
        brand: form.get("brand"),
        model: form.get("model"),
        terms: form.get("terms"),
        image: imageUrl,
      });

      toast.success("Equipment added! Waiting for admin approval.");
      e.currentTarget.reset();
      setFile(null);
      setPreview("");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to add equipment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      {/* ...name, description, category (dropdown), location, rentalPrice, rentalType,
           availableQuantity, condition, brand, model, terms inputs with name="..." ... */}

      <div className="md:col-span-2">
        <label className="label">Equipment image</label>
        <input type="file" accept="image/*" className="file-input file-input-bordered w-full" onChange={onFileChange} />
        {preview && <SafeImage src={preview} alt="Preview" className="mt-2 h-40 w-full rounded-lg object-cover" />}
      </div>

      <button className="btn btn-primary md:col-span-2" disabled={loading}>
        {loading ? "Uploading..." : "Add Equipment"}
      </button>
    </form>
  );
}