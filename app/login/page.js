// app/login/page.js
import { Suspense } from "react";
import LoginForm from "./LoginForm";
import Loader from "@/components/common/Loader";

export default function LoginPage() {
  // useSearchParams (inside LoginForm) must be wrapped in Suspense, or the Vercel build fails
  return (
    <Suspense fallback={<Loader />}>
      <LoginForm />
    </Suspense>
  );
}