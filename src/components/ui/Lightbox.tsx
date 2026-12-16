"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import SafeImage from "./SafeImage";
import type { Cookie } from "@/types";

interface LightboxProps {
  cookie: Cookie | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Fullscreen modal for viewing a cookie's photo at a larger size, along
 * with its name and description. Closes on Escape, backdrop click, or
 * the close button. Optional prev/next lets visitors browse the gallery
 * without closing the modal.
 */
export default function Lightbox({ cookie, onClose, onPrev, onNext }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cookie) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [cookie, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {cookie && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={cookie.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/70 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl sm:grid-cols-2"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-brown shadow-sm transition-colors hover:bg-pink-light sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-square sm:aspect-auto">
              <SafeImage
                src={cookie.image}
                alt={cookie.alt ?? cookie.name}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="flex flex-col gap-3 p-6 sm:p-8">
              <span className="inline-flex w-fit items-center rounded-full bg-pink-light px-3 py-1 text-xs font-semibold text-brown">
                {cookie.category}
              </span>
              <h3 className="font-heading text-2xl font-medium text-brown sm:text-3xl">
                {cookie.name}
              </h3>
              <p className="text-dark/70">{cookie.description}</p>
            </div>

            {(onPrev || onNext) && (
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3 sm:hidden">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous cookie"
                  className="rounded-full bg-white/90 p-2 text-brown shadow-sm"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next cookie"
                  className="rounded-full bg-white/90 p-2 text-brown shadow-sm"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}

            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous cookie"
                className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-2 text-brown shadow-sm transition-colors hover:bg-pink-light sm:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next cookie"
                className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-2 text-brown shadow-sm transition-colors hover:bg-pink-light sm:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
