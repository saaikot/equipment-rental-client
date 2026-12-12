// components/common/SectionTitle.jsx
// Every section heading on the site uses this, so size, color and spacing stay identical.
export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 opacity-70">{subtitle}</p>}
      <div className="mx-auto mt-4 h-1 w-16 rounded bg-primary"></div>
    </div>
  );
}