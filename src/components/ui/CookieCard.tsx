"use client";

import { motion } from "framer-motion";
import SafeImage from "./SafeImage";
import type { Cookie } from "@/types";

interface CookieCardProps {
  cookie: Cookie;
  onSelect: () => void;
  /** Used to vary card height for the editorial masonry-style grid. */
  tall?: boolean;
}

/**
 * A single gallery tile: photo, category badge, name, and short
 * description. Clicking/activating opens the lightbox via `onSelect`.
 */
export default function CookieCard({ cookie, onSelect, tall }: CookieCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white text-left shadow-md shadow-brown/5 ring-1 ring-brown/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-brown/15 focus-visible:shadow-xl ${
        tall ? "sm:row-span-2" : ""
      }`}
      aria-haspopup="dialog"
    >
      <div
        className={`relative w-full overflow-hidden ${
          tall ? "aspect-[4/5] sm:aspect-[4/6]" : "aspect-[4/5] sm:aspect-square"
        }`}
      >
        <SafeImage
          src={cookie.image}
          alt={cookie.alt ?? `${cookie.name} — ${cookie.description}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brown shadow-sm backdrop-blur-sm">
          {cookie.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4 sm:p-5">
        <h3 className="font-heading text-lg font-medium text-brown">{cookie.name}</h3>
        <p className="line-clamp-2 text-sm text-dark/70">{cookie.description}</p>
      </div>
    </motion.button>
  );
}
