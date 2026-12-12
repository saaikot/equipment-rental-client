// components/home/RecentlyAdded.jsx
"use client";
import SectionTitle from "@/components/common/SectionTitle";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import CardSkeleton from "@/components/equipment/CardSkeleton";
import useApiData from "@/lib/useApiData";

export default function RecentlyAdded() {
  // The newest 4 approved items, sorted and limited on the server
  const { data, loading } = useApiData("/equipment?sort=newest&limit=4");

  return (
    <section className="bg-base-200 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle title="Recently Added" subtitle="Fresh listings from our owners." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading && <CardSkeleton count={4} />}
          {data?.items?.map((item) => (
            <EquipmentCard key={item._id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}