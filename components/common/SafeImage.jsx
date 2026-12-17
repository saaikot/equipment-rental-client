// components/common/SafeImage.jsx
"use client";
import { useState } from "react";

const FALLBACK = "https://placehold.co/600x400?text=No+Image";

// Shows a placeholder when the link is empty or broken.
// referrerPolicy fixes Google profile pictures that sometimes fail to load.
export default function SafeImage({ src, alt = "", className = "", fallback = FALLBACK }) {
  const [failed, setFailed] = useState(false);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={!src || failed ? fallback : src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}