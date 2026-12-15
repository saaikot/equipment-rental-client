// app/payment/cancel/page.js
import Link from "next/link";

export default function PaymentCancel() {
  return (
    <section className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">Payment cancelled</h1>
      <p className="mt-3 opacity-70">No money was taken. You can try booking again anytime.</p>
      <Link href="/equipment" className="btn btn-primary mt-8">Back to equipment</Link>
    </section>
  );
}