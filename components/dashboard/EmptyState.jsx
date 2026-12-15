// components/dashboard/EmptyState.jsx
export default function EmptyState({ title, text, children }) {
  return (
    <div className="rounded-xl border border-dashed border-base-300 bg-base-100 py-16 text-center">
      <p className="text-lg font-bold">{title}</p>
      {text && <p className="mt-1 text-sm opacity-70">{text}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}