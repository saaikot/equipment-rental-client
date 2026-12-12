// components/home/WhyChooseUs.jsx
import { FaTag, FaUserCheck, FaCalendarDays, FaLock } from "react-icons/fa6";
import SectionTitle from "@/components/common/SectionTitle";

const benefits = [
  { icon: FaTag, title: "Affordable Prices", text: "Rent only for the days you need and save the cost of buying." },
  { icon: FaUserCheck, title: "Verified Owners", text: "Every listing is reviewed and approved by our team before it goes live." },
  { icon: FaCalendarDays, title: "Flexible Periods", text: "Choose daily, weekly or monthly rental to match your project." },
  { icon: FaLock, title: "Secure Payments", text: "Pay safely online with Stripe. Your card details never touch our server." },
];

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
      <SectionTitle title="Why Choose Us" subtitle="Everything you need for a smooth rental experience." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-base-300 bg-base-100 p-6 text-center shadow-sm">
            <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary text-xl text-primary-content">
              <Icon />
            </span>
            <h3 className="mb-2 text-lg font-bold">{title}</h3>
            <p className="text-sm opacity-70">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}