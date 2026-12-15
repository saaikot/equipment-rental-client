// components/equipment/EquipmentDetails.jsx
"use client";
import { useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { FaLocationDot, FaHeart } from "react-icons/fa6";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import { useSession } from "@/lib/auth-client";
import Loader from "@/components/common/Loader";
import SafeImage from "@/components/common/SafeImage";
import BookingModal from "./BookingModal";

// Small helper for the info grid
function Info({ label, value }) {
  return (
    <div className="rounded-lg bg-base-200 p-3">
      <p className="text-xs uppercase opacity-60">{label}</p>
      <p className="font-semibold">{value || "-"}</p>
    </div>
  );
}

export default function EquipmentDetails() {
  const { id } = useParams();
  const { data: session } = useSession();
  const { data: item, loading, error } = useApiData(`/equipment/${id}`);
  const dialogRef = useRef(null); // used to open the booking modal

  // Only customers can book and save favorites
  const isCustomer = session?.user?.role === "customer";

  const addFavorite = async () => {
    try {
      await api.post("/favorites", { equipmentId: id });
      toast.success("Added to favorites");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add to favorites");
    }
  };

  if (loading) return <Loader />;

  if (error || !item) {
    return (
      <div className="py-20 text-center">
        <p className="text-xl font-bold">Equipment not found</p>
        <Link href="/equipment" className="btn btn-primary mt-4">Back to equipment</Link>
      </div>
    );
  }

  const available = item.availableQuantity > 0;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <SafeImage
          src={item.image}
          alt={item.name}
          className="h-80 w-full rounded-2xl object-cover shadow-lg lg:h-[28rem]"
        />

        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="badge badge-outline">{item.category}</span>
            <span className={`badge ${available ? "badge-success" : "badge-error"}`}>
              {available ? "Available" : "Unavailable"}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold">{item.name}</h1>
          <p className="mt-2 flex items-center gap-1 opacity-70">
            <FaLocationDot className="text-primary" /> {item.location}
          </p>

          <p className="mt-4 text-3xl font-extrabold text-primary">
            ${item.rentalPrice}
            <span className="text-base font-medium opacity-70"> / {item.rentalType}</span>
          </p>

          <p className="mt-4 opacity-80">{item.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Info label="Rental type" value={item.rentalType} />
            <Info label="Available quantity" value={item.availableQuantity} />
            <Info label="Condition" value={item.condition} />
            <Info label="Brand / Model" value={`${item.brand || "-"} ${item.model || ""}`} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {isCustomer ? (
              <>
                <button
                  className="btn btn-primary"
                  disabled={!available}
                  onClick={() => dialogRef.current?.showModal()}
                >
                  Book Now
                </button>
                <button className="btn btn-outline" onClick={addFavorite}>
                  <FaHeart /> Add to Favorites
                </button>
              </>
            ) : (
              <p className="rounded-lg bg-base-200 p-3 text-sm">
                Only customer accounts can book equipment. You are logged in as {session?.user?.role}.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-base-300 p-6">
          <h2 className="mb-4 text-xl font-bold">Owner Information</h2>
          <div className="flex items-center gap-4">
            <SafeImage
              src={item.ownerImage}
              alt={item.ownerName}
              fallback="https://placehold.co/80x80?text=O"
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">{item.ownerName}</p>
              <p className="text-sm opacity-70">{item.ownerEmail}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-base-300 p-6">
          <h2 className="mb-4 text-xl font-bold">Rental Terms and Conditions</h2>
          <p className="text-sm opacity-80">{item.terms}</p>
        </div>
      </div>

      {isCustomer && <BookingModal item={item} dialogRef={dialogRef} />}
    </section>
  );
}