// components/dashboard/EquipmentForm.jsx
"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";
import { CATEGORIES, RENTAL_TYPES } from "@/lib/constants";
import SafeImage from "@/components/common/SafeImage";

const CONDITIONS = ["Excellent", "Good", "Fair"];

// The only fields this form works with (anything else from the database is ignored)
const EMPTY = {
  name: "", description: "", category: CATEGORIES[0], location: "",
  rentalPrice: "", rentalType: RENTAL_TYPES[0], availableQuantity: "",
  condition: "Good", brand: "", model: "", terms: "", image: "",
};

// initial: existing equipment when updating (empty when adding)
// onSubmit(data): the page decides what to do with the finished data (POST or PATCH)
export default function EquipmentForm({ initial, submitLabel, onSubmit }) {
  const { data: session } = useSession();

  // Start from EMPTY and copy only the known fields from `initial`
  const [form, setForm] = useState(() => {
    const start = { ...EMPTY };
    Object.keys(EMPTY).forEach((key) => {
      if (initial?.[key] !== undefined) start[key] = initial[key];
    });
    return start;
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const pickFile = (e) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    setFile(picked);
    setPreview(URL.createObjectURL(picked)); // local preview before uploading
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file && !form.image) return toast.error("Please choose an image or paste an image URL");

    try {
      setSaving(true);

      // Try imgbb first. If imgbb fails but the owner pasted a link, use the link instead.
      let image = form.image;
      if (file) {
        try {
          image = await uploadImage(file);
        } catch (err) {
          if (!form.image) throw err; // no fallback link, so show the real error
          toast("imgbb failed, using the image link instead");
        }
      }

      // Hand the finished data to the page (it sends POST or PATCH)
      await onSubmit({ ...form, image });
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const input = "input input-bordered w-full";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm md:grid-cols-2">
      <label className="form-control md:col-span-2">
        <span className="label-text mb-1">Equipment name</span>
        <input name="name" required value={form.name} onChange={change} className={input} />
      </label>

      <label className="form-control md:col-span-2">
        <span className="label-text mb-1">Description</span>
        <textarea name="description" required value={form.description} onChange={change} className="textarea textarea-bordered w-full" rows={3} />
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Category</span>
        <select name="category" value={form.category} onChange={change} className="select select-bordered w-full">
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Location</span>
        <input name="location" required value={form.location} onChange={change} className={input} />
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Rental price ($)</span>
        <input name="rentalPrice" type="number" min="1" required value={form.rentalPrice} onChange={change} className={input} />
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Rental type</span>
        <select name="rentalType" value={form.rentalType} onChange={change} className="select select-bordered w-full">
          {RENTAL_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Available quantity</span>
        <input name="availableQuantity" type="number" min="0" required value={form.availableQuantity} onChange={change} className={input} />
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Equipment condition</span>
        <select name="condition" value={form.condition} onChange={change} className="select select-bordered w-full">
          {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Brand</span>
        <input name="brand" required value={form.brand} onChange={change} className={input} />
      </label>

      <label className="form-control">
        <span className="label-text mb-1">Model</span>
        <input name="model" required value={form.model} onChange={change} className={input} />
      </label>

      {/* Image: uploaded to imgbb, or a pasted link as a backup */}
      <div className="md:col-span-2">
        <span className="label-text mb-1 block">Equipment image</span>
        <input type="file" accept="image/*" onChange={pickFile} className="file-input file-input-bordered w-full" />

        {/* Fallback: paste a direct image link (works even when imgbb is down) */}
        <input
          name="image"
          type="url"
          value={form.image}
          onChange={change}
          placeholder="Or paste an image URL (https://...)"
          className="input input-bordered mt-2 w-full"
        />

        {(preview || form.image) && (
          <SafeImage src={preview || form.image} alt="Preview" className="mt-3 h-40 w-full max-w-xs rounded-lg object-cover" />
        )}
      </div>

      <label className="form-control md:col-span-2">
        <span className="label-text mb-1">Rental terms and conditions</span>
        <textarea name="terms" required value={form.terms} onChange={change} className="textarea textarea-bordered w-full" rows={3} />
      </label>

      {/* Read only info: the server fills these in, the owner cannot change them */}
      <div className="rounded-lg bg-base-200 p-3 text-sm md:col-span-2">
        <p><b>Status:</b> Pending (an admin reviews every new listing)</p>
        <p><b>Owner:</b> {session?.user?.name} ({session?.user?.email})</p>
      </div>

      <div className="md:col-span-2">
        <button className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}