"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  children?: ReactNode;
}

/**
 * Reusable heading block for sections: optional badge pill, big playful
 * title, and supporting subtitle. Fades/slides in on scroll.
 */
export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  children,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {badge && (
        <span className="inline-flex items-center rounded-full bg-pink-light px-4 py-1.5 text-sm font-semibold text-brown">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-brown text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-dark/70 text-balance">{subtitle}</p>
      )}
      {children}
    </motion.div>
  );
}
