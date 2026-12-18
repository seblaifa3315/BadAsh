"use client";

import { motion } from "framer-motion";
import SafeImage from "./SafeImage";
import type { Cookie } from "@/types";

interface CookieCardProps {
  cookie: Cookie;
}

/**
 * A single gallery tile: photo, category badge, name, and short
 * description. Static — not interactive, but has a decorative hover effect.
 */
export default function CookieCard({ cookie }: CookieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white text-left shadow-md shadow-brown/5 ring-1 ring-brown/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-brown/15"
    >
      <div className="relative w-full overflow-hidden aspect-[4/5] sm:aspect-square">
        <SafeImage
          src={cookie.image}
          alt={cookie.alt ?? `${cookie.name} — ${cookie.description}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brown shadow-sm backdrop-blur-sm">
          {cookie.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4 sm:p-5">
        <h3 className="font-heading text-lg font-medium text-brown">{cookie.name}</h3>
        <p className="line-clamp-2 text-sm text-dark/70">{cookie.description}</p>
      </div>
    </motion.div>
  );
}
