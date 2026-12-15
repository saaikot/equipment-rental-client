// components/equipment/AllEquipment.jsx
"use client";
import { useRouter, useSearchParams } from "next/navigation";
import SectionTitle from "@/components/common/SectionTitle";
import Pagination from "@/components/common/Pagination";
import EquipmentCard from "./EquipmentCard";
import CardSkeleton from "./CardSkeleton";
import useApiData from "@/lib/useApiData";
import { CATEGORIES, RENTAL_TYPES } from "@/lib/constants";

const FIELDS = ["search", "category", "rentalType", "minPrice", "maxPrice", "availability", "sort"];

export default function AllEquipment() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // The filters live in the URL, so reload and the browser back button keep working
  const page = Number(searchParams.get("page")) || 1;

  // Ask the Express server. It does the searching, filtering, sorting and paging (9 per page).
  const query = new URLSearchParams(searchParams.toString());
  query.set("limit", "9");
  const { data, loading, error } = useApiData(`/equipment?${query.toString()}`);

  // Read the filter form and write the values into the URL (empty values are skipped)
  const applyFilters = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    FIELDS.forEach((name) => {
      const value = String(form.get(name) || "").trim();
      if (value) params.set(name, value);
    });
    router.replace(`/equipment?${params.toString()}`, { scroll: false }); // page resets to 1
  };

  const goToPage = (n) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(n));
    router.push(`/equipment?${params.toString()}`);
  };

  const get = (name) => searchParams.get(name) || "";

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <SectionTitle title="All Equipment" subtitle="Search, filter and sort to find the right equipment." />

      {/* key = the URL, so the form shows the current URL values after every change (and after Reset) */}
      <form
        key={searchParams.toString()}
        onSubmit={applyFilters}
        className="mb-8 grid gap-3 rounded-xl border border-base-300 bg-base-100 p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
      >
        <input
          name="search"
          defaultValue={get("search")}
          placeholder="Search by name, location or category"
          className="input input-bordered w-full sm:col-span-2"
        />

        {/* Selects apply instantly when changed */}
        <select
          name="category"
          defaultValue={get("category")}
          className="select select-bordered w-full"
          onChange={(e) => e.currentTarget.form.requestSubmit()}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          name="rentalType"
          defaultValue={get("rentalType")}
          className="select select-bordered w-full"
          onChange={(e) => e.currentTarget.form.requestSubmit()}
        >
          <option value="">Any rental type</option>
          {RENTAL_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <input name="minPrice" type="number" min="0" defaultValue={get("minPrice")} placeholder="Min price" className="input input-bordered w-full" />
        <input name="maxPrice" type="number" min="0" defaultValue={get("maxPrice")} placeholder="Max price" className="input input-bordered w-full" />

        <select
          name="availability"
          defaultValue={get("availability")}
          className="select select-bordered w-full"
          onChange={(e) => e.currentTarget.form.requestSubmit()}
        >
          <option value="">Any availability</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>

        <select
          name="sort"
          defaultValue={get("sort")}
          className="select select-bordered w-full"
          onChange={(e) => e.currentTarget.form.requestSubmit()}
        >
          <option value="">Recently Added</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>

        <div className="flex gap-2 sm:col-span-2 lg:col-span-4 lg:justify-end">
          <button type="button" className="btn btn-ghost" onClick={() => router.replace("/equipment")}>
            Reset
          </button>
          <button className="btn btn-primary">Search</button>
        </div>
      </form>

      {/* 3-column grid: 1 column on phones, 2 on tablets, 3 on desktop */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading && <CardSkeleton count={9} />}
        {data?.items?.map((item) => (
          <EquipmentCard key={item._id} item={item} />
        ))}
      </div>

      {error && <p className="mt-6 text-center text-error">Could not load equipment. Please try again.</p>}

      {data?.items?.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg font-semibold">No equipment found</p>
          <p className="opacity-70">Try different filters.</p>
          <button className="btn btn-primary mt-4" onClick={() => router.replace("/equipment")}>
            Reset filters
          </button>
        </div>
      )}

      {data && <p className="mt-6 text-center text-sm opacity-60">{data.total} item(s) found</p>}
      <Pagination page={page} pages={data?.pages || 1} onChange={goToPage} />
    </section>
  );
}