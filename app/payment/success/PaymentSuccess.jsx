// app/payment/success/PaymentSuccess.jsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import api from "@/lib/api";
import Loader from "@/components/common/Loader";

export default function PaymentSuccess() {
  const sessionId = useSearchParams().get("session_id"); // Stripe adds this to the url
  const [result, setResult] = useState({ payment: null, failed: false });

  useEffect(() => {
    if (!sessionId) return;
    // Ask our server to verify the payment with Stripe and save the transaction.
    // Refreshing this page is safe: the server never saves the same payment twice.
    api
      .post("/payments/confirm", { sessionId })
      .then((res) => setResult({ payment: res.data.payment, failed: false }))
      .catch(() => setResult({ payment: null, failed: true }));
  }, [sessionId]);

  const failed = !sessionId || result.failed;
  if (!failed && !result.payment) return <Loader />;

  return (
    <section className="mx-auto max-w-lg px-4 py-20 text-center">
      {failed ? (
        <>
          <h1 className="text-3xl font-extrabold text-error">Payment could not be confirmed</h1>
          <p className="mt-3 opacity-70">If money was taken, contact support with your receipt.</p>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-extrabold text-success">Payment Successful!</h1>
          <p className="mt-3 opacity-70">Your booking is confirmed.</p>
          <div className="mt-6 rounded-xl bg-base-200 p-4 text-left text-sm">
            <p><b>Equipment:</b> {result.payment.equipmentName}</p>
            <p><b>Amount paid:</b> ${result.payment.amount}</p>
            <p className="break-all"><b>Transaction ID:</b> {result.payment.transactionId}</p>
          </div>
        </>
      )}
      <Link href="/dashboard" className="btn btn-primary mt-8">Go to My Rentals</Link>
    </section>
  );
}