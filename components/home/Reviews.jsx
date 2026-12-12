// components/home/Reviews.jsx
"use client";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa6";
import SectionTitle from "@/components/common/SectionTitle";
import SafeImage from "@/components/common/SafeImage";
import useApiData from "@/lib/useApiData";

export default function Reviews() {
  const { data, loading } = useApiData("/reviews");

  return (
    <section className="bg-base-200 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle title="What Customers Say" subtitle="Real feedback from people who rented with us." />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading && <div className="skeleton h-48 w-full sm:col-span-2 lg:col-span-4"></div>}

          {data?.slice(0, 4).map((review, index) => (
            <motion.div
              key={review._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex h-full flex-col rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              {/* Rating stars: filled up to the rating number */}
              <div className="mb-3 flex gap-1 text-warning">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className={i < review.rating ? "" : "opacity-20"} />
                ))}
              </div>
              <p className="flex-1 text-sm opacity-80">{review.comment}</p>
              <div className="mt-5 flex items-center gap-3">
                <SafeImage
                  src={review.image}
                  alt={review.name}
                  fallback={`https://placehold.co/80x80?text=${review.name?.[0] || "U"}`}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <span className="font-semibold">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}