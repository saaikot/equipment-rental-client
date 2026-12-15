// components/dashboard/TableCard.jsx
// A responsive table box: on small screens the table scrolls sideways inside the box.
export default function TableCard({ children }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-base-300 bg-base-100 shadow-sm">
      <table className="table">{children}</table>
    </div>
  );
}