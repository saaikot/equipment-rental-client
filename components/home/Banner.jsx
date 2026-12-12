// components/home/Banner.jsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import SafeImage from "@/components/common/SafeImage";
import { BANNER_IMAGE } from "@/lib/constants";

export default function Banner() {
  return (
    <section className="bg-secondary text-secondary-content">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        {/* Text slides in from the left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-primary mb-4">Trusted equipment marketplace</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Rent the right equipment, <span className="text-primary">exactly when you need it</span>
          </h1>
          <p className="mt-5 max-w-xl opacity-80">
            Browse verified equipment from local owners, book for the dates you want and pay securely online.
            No big purchase, no hassle.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/equipment" className="btn btn-primary">Browse Equipment</Link>
            <Link href="/register" className="btn btn-outline border-white/40 text-white hover:bg-white hover:text-secondary">
              List Your Equipment
            </Link>
          </div>
        </motion.div>

        {/* Image fades and scales in */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SafeImage
            src={BANNER_IMAGE}
            alt="Rental equipment"
            className="h-72 w-full rounded-2xl object-cover shadow-2xl md:h-96"
          />
        </motion.div>
      </div>
    </section>
  );
}