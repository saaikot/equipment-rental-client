// components/equipment/EquipmentCard.jsx
"use client";
import { useRouter } from "next/navigation";
import { FaLocationDot } from "react-icons/fa6";
import { useSession } from "@/lib/auth-client";
import SafeImage from "@/components/common/SafeImage";

export default function EquipmentCard({ item }) {
  const router = useRouter();
  const { data: session } = useSession();
  const available = item.availableQuantity > 0;

  // Not logged in -> go to Login (and come back here after). Logged in -> details page.
  const handleView = () => {
    const target = `/equipment/${item._id}`;
    if (!session) router.push(`/login?next=${target}`);
    else router.push(target);
  };

  return (
    // h-full + flex-col keeps every card the same height, the button always sits at the bottom
    <div className="card h-full border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <figure className="h-52 w-full overflow-hidden">
        <SafeImage src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </figure>

      <div className="card-body flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="badge badge-outline badge-sm">{item.category}</span>
          <span className={`badge badge-sm ${available ? "badge-success" : "badge-error"}`}>
            {available ? "Available" : "Unavailable"}
          </span>
        </div>

        <h3 className="line-clamp-1 text-lg font-bold">{item.name}</h3>

        <p className="flex items-center gap-1 text-sm opacity-70">
          <FaLocationDot className="text-primary" /> {item.location}
        </p>

        <p className="text-xl font-extrabold text-primary">
          ${item.rentalPrice}
          <span className="text-sm font-medium opacity-70"> / {item.rentalType}</span>
        </p>

        <button onClick={handleView} className="btn btn-primary mt-auto w-full">
          View Details
        </button>
      </div>
    </div>
  );
}