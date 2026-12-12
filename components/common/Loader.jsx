// components/common/Loader.jsx
// One loading spinner used on every page and guard.
export default function Loader({ full = true }) {
  return (
    <div className={`flex items-center justify-center ${full ? "min-h-[60vh]" : "py-10"}`}>
      <span className="loading loading-spinner loading-lg text-primary"></span>
    </div>
  );
}