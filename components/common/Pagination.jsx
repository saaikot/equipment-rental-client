// components/common/Pagination.jsx
// Shows Prev, page numbers and Next. onChange(pageNumber) is called when a button is clicked.
export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null; // nothing to paginate

  // Show at most 5 page numbers around the current page
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const end = Math.min(pages, start + 4);
  const numbers = [];
  for (let i = start; i <= end; i++) numbers.push(i);

  return (
    <div className="join mt-10 flex justify-center">
      <button className="btn join-item" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Prev
      </button>
      {numbers.map((n) => (
        <button
          key={n}
          className={`btn join-item ${n === page ? "btn-primary" : ""}`}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button className="btn join-item" disabled={page === pages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}