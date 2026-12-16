"use client";

import { useCallback, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import CookieCard from "@/components/ui/CookieCard";
import Lightbox from "@/components/ui/Lightbox";
import SectionHeading from "@/components/ui/SectionHeading";
import { cookies } from "@/data/cookies";

// Indices (0-based) that get a taller card for an editorial, asymmetrical
// grid feel on larger screens.
const TALL_INDICES = new Set([0, 5, 8]);

const CATEGORIES = ["All", ...Array.from(new Set(cookies.map((cookie) => cookie.category)))];

/**
 * A portfolio of custom cookie EXAMPLES for inspiration — not a fixed
 * product catalog. Content comes entirely from `src/data/cookies.ts`.
 * Category chips filter the grid; clicking a card opens a lightbox with
 * prev/next navigation through the currently filtered set.
 */
export default function CookieGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredCookies = useMemo(
    () =>
      activeCategory === "All"
        ? cookies
        : cookies.filter((cookie) => cookie.category === activeCategory),
    [activeCategory]
  );

  const selectCategory = useCallback((category: string) => {
    setActiveCategory(category);
    setActiveIndex(null);
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + filteredCookies.length) % filteredCookies.length
      ),
    [filteredCookies.length]
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % filteredCookies.length)),
    [filteredCookies.length]
  );

  const activeCookie = activeIndex !== null ? filteredCookies[activeIndex] : null;

  return (
    <section id="gallery" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          badge="Gallery"
          title="A Little Inspiration for Your Next Creation"
          subtitle="Every occasion deserves something special. Explore some of the possibilities and imagine what we could create together!"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:mt-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              aria-pressed={activeCategory === category}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-brown text-white shadow-sm"
                  : "bg-white text-brown ring-1 ring-brown/10 hover:bg-pink-light"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:auto-rows-[1fr] sm:grid-flow-row-dense lg:grid-cols-3">
          {filteredCookies.map((cookie, index) => (
            <CookieCard
              key={cookie.id}
              cookie={cookie}
              tall={TALL_INDICES.has(index)}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-3xl bg-pink-light px-6 py-10 text-center sm:mt-20 sm:px-10">
          <h3 className="font-heading text-2xl font-semibold text-brown sm:text-3xl">
            Have Something Different in Mind?
          </h3>
          <p className="max-w-xl text-dark/70">
            These are just a few examples. Tell us your idea and let&apos;s create
            something completely unique!
          </p>
          <Button href="#contact" variant="primary" className="mt-2">
            Let&apos;s Create Your Cookies
          </Button>
        </div>
      </div>

      <Lightbox cookie={activeCookie} onClose={close} onPrev={showPrev} onNext={showNext} />
    </section>
  );
}
