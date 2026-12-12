// app/register/page.js
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signUp } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";
import { validatePassword } from "@/lib/validators";
import { BRAND } from "@/lib/constants";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");

    // Password rule check (uppercase, lowercase, min 6). Show a toast if it fails.
    const passwordError = validatePassword(password);
    if (passwordError) return toast.error(passwordError);

    try {
      setLoading(true);

      // Photo: upload the file to imgbb if one was chosen, otherwise use the pasted link
      let image = form.get("photoUrl") || "";
      if (photoFile) image = await uploadImage(photoFile);

      // Create the account. The role is NOT sent: the server always makes new users "customer".
      const { error } = await signUp.email({ name, email, password, image });
      if (error) return toast.error(error.message || "Registration failed");

      toast.success("Registration successful!");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-md items-center px-4 py-12">
      <div className="card w-full border border-base-300 bg-base-100 shadow-lg">
        <form onSubmit={onSubmit} className="card-body gap-3">
          <h1 className="text-2xl font-extrabold">Create your {BRAND} account</h1>

          <input name="name" required placeholder="Full name" className="input input-bordered w-full" />
          <input name="email" type="email" required placeholder="Email" className="input input-bordered w-full" />

          {/* Photo: paste a direct link OR upload a file (imgbb) */}
          <input name="photoUrl" type="url" placeholder="Photo URL (direct image link)" className="input input-bordered w-full" />
          <input
            type="file"
            accept="image/*"
            className="file-input file-input-bordered w-full"
            onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
          />

          <input name="password" type="password" required placeholder="Password" className="input input-bordered w-full" />
          <p className="text-xs opacity-60">At least 6 characters with an uppercase and a lowercase letter.</p>

          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="text-center text-sm">
            Already have an account? <Link href="/login" className="link link-primary">Login</Link>
          </p>
        </form>
      </div>
    </section>
  );
}