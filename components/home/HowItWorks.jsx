// components/home/HowItWorks.jsx
// The id lets the navbar link "/#how-it-works" scroll straight to this section.
import SectionTitle from "@/components/common/SectionTitle";

const steps = [
  { no: "01", title: "Browse", text: "Search and filter equipment by category, price and location." },
  { no: "02", title: "Book", text: "Pick your rental dates and quantity. We check availability for you." },
  { no: "03", title: "Pay", text: "Complete a secure payment with Stripe in a few clicks." },
  { no: "04", title: "Use", text: "Receive the equipment, finish your work and return it on time." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 md:py-20">
      <SectionTitle title="How It Works" subtitle="Rent equipment in four simple steps." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div key={step.no} className="rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm">
            <span className="text-4xl font-extrabold text-primary">{step.no}</span>
            <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm opacity-70">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}