// components/equipment/CardSkeleton.jsx
// Grey placeholder cards shown while data loads, so the page does not jump.
export default function CardSkeleton({ count = 3 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton h-96 w-full"></div>
      ))}
    </>
  );
}