// app/contact/page.js
"use client";
import toast from "react-hot-toast";
import { FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import SectionTitle from "@/components/common/SectionTitle";

const info = [
  { icon: FaEnvelope, label: "Email", value: "support@rentease.com" },
  { icon: FaPhone, label: "Phone", value: "+880 1700-000000" },
  { icon: FaLocationDot, label: "Address", value: "Dhaka, Bangladesh" },
];

export default function Contact() {
  // There is no backend for this form (it is not required), so we only show a confirmation.
  const onSubmit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    toast.success("Thanks! We will get back to you soon.");
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <SectionTitle title="Contact Us" subtitle="Questions about a booking or a listing? Send us a message." />

      <div className="grid gap-8 md:grid-cols-2">
        <div className="grid content-start gap-4">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-xl border border-base-300 bg-base-100 p-5 shadow-sm">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Icon /></span>
              <div>
                <p className="text-sm opacity-70">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="grid gap-3 rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm">
          <input required placeholder="Your name" className="input input-bordered w-full" />
          <input required type="email" placeholder="Your email" className="input input-bordered w-full" />
          <textarea required rows={4} placeholder="Your message" className="textarea textarea-bordered w-full" />
          <button className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}