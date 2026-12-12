// app/login/LoginForm.jsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "@/lib/auth-client";
import { safeNext } from "@/lib/validators";

export default function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next")); // go back to the page the user wanted
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      setLoading(true);
      const { error } = await signIn.email({
        email: form.get("email"),
        password: form.get("password"),
      });
      if (error) return toast.error(error.message || "Invalid email or password");
      toast.success("Login successful!");
      router.push(next);
    } finally {
      setLoading(false);
    }
  };

  // Google login. New Google users get the "customer" role by default (set in lib/auth.js)
  const googleLogin = async () => {
    await signIn.social({ provider: "google", callbackURL: next });
  };

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-md items-center px-4 py-12">
      <div className="card w-full border border-base-300 bg-base-100 shadow-lg">
        <form onSubmit={onSubmit} className="card-body gap-3">
          <h1 className="text-2xl font-extrabold">Welcome back</h1>

          <input name="email" type="email" required placeholder="Email" className="input input-bordered w-full" />
          <input name="password" type="password" required placeholder="Password" className="input input-bordered w-full" />

          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="divider text-xs">OR</div>

          <button type="button" onClick={googleLogin} className="btn btn-outline">
            <FcGoogle className="text-xl" /> Continue with Google
          </button>

          <p className="text-center text-sm">
            New here? <Link href="/register" className="link link-primary">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  );
}