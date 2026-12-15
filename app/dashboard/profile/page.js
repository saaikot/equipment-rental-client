// app/dashboard/profile/page.js
"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import { useSession } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";
import PageHeader from "@/components/dashboard/PageHeader";
import Loader from "@/components/common/Loader";
import SafeImage from "@/components/common/SafeImage";

// The form is a separate component so it starts with the loaded user values
function ProfileForm({ user }) {
  const { refetch } = useSession(); // used to refresh the navbar avatar and name after saving
  const [form, setForm] = useState({
    name: user.name || "",
    image: user.image || "",
    phone: user.phone || "",
    address: user.address || "",
  });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);

      // If a new photo file was chosen, upload it to imgbb first
      let image = form.image;
      if (file) image = await uploadImage(file);

      // The server only accepts these 4 fields. Email and role can never be changed here.
      await api.patch("/users/me", { name: form.name, image, phone: form.phone, address: form.address });

      setForm((f) => ({ ...f, image }));
      setFile(null);
      refetch?.(); // refresh the session so the navbar shows the new data
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Could not update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Summary card */}
      <div className="rounded-xl border border-base-300 bg-base-100 p-6 text-center shadow-sm">
        <SafeImage
          src={form.image}
          alt={form.name}
          fallback="https://placehold.co/160x160?text=User"
          className="mx-auto h-28 w-28 rounded-full object-cover"
        />
        <h2 className="mt-4 text-xl font-bold">{form.name}</h2>
        <p className="text-sm opacity-70">{user.email}</p>
        <span className="badge badge-primary mt-3 capitalize">{user.role}</span>
      </div>

      {/* Edit form */}
      <form onSubmit={onSubmit} className="grid gap-4 rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm lg:col-span-2">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="form-control">
            <span className="label-text mb-1">Name</span>
            <input name="name" required value={form.name} onChange={change} className="input input-bordered w-full" />
          </label>
          <label className="form-control">
            <span className="label-text mb-1">Email (cannot be changed)</span>
            <input value={user.email} disabled className="input input-bordered w-full" />
          </label>
          <label className="form-control">
            <span className="label-text mb-1">Phone number</span>
            <input name="phone" value={form.phone} onChange={change} placeholder="01XXXXXXXXX" className="input input-bordered w-full" />
          </label>
          <label className="form-control">
            <span className="label-text mb-1">Address</span>
            <input name="address" value={form.address} onChange={change} className="input input-bordered w-full" />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="form-control">
            <span className="label-text mb-1">Profile image URL</span>
            <input name="image" type="url" value={form.image} onChange={change} placeholder="https://..." className="input input-bordered w-full" />
          </label>
          <label className="form-control">
            <span className="label-text mb-1">Or upload a new photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="file-input file-input-bordered w-full"
            />
          </label>
        </div>

        <div>
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Update Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ProfilePage() {
  const { data: user, loading, error } = useApiData("/users/me");

  return (
    <>
      <PageHeader title="My Profile" subtitle="Update your personal information." />
      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load your profile.</p>}
      {user && <ProfileForm user={user} />}
    </>
  );
}