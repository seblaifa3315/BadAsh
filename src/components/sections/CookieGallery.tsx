"use client";

import { Search, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import CookieCard from "@/components/ui/CookieCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { cookies } from "@/data/cookies";

const CATEGORIES = ["All", ...Array.from(new Set(cookies.map((cookie) => cookie.category)))];

// Deterministic PRNG (mulberry32) so the shuffle below is identical on the
// server and the client — avoids a hydration mismatch from Math.random().
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], seed: number): T[] {
  const result = [...items];
  const random = seededRandom(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Shuffled once at module load so "All" interleaves categories instead of
// grouping them, while staying identical between server and client renders.
const shuffledCookies = shuffle(cookies, 42);

// How many cards to reveal initially, and per "Show More" click.
const INITIAL_COUNT = 9;
const LOAD_MORE_COUNT = 9;

/**
 * A portfolio of custom cookie EXAMPLES for inspiration — not a fixed
 * product catalog. Content comes entirely from `src/data/cookies.ts`.
 * Category chips filter the grid.
 */
export default function CookieGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const filteredCookies = useMemo(() => {
    const byCategory =
      activeCategory === "All"
        ? shuffledCookies
        : shuffledCookies.filter((cookie) => cookie.category === activeCategory);

    const query = searchQuery.trim().toLowerCase();
    if (!query) return byCategory;

    return byCategory.filter(
      (cookie) =>
        cookie.name.toLowerCase().includes(query) ||
        cookie.description.toLowerCase().includes(query)
    );
  }, [activeCategory, searchQuery]);

  const visibleCookies = useMemo(
    () => filteredCookies.slice(0, visibleCount),
    [filteredCookies, visibleCount]
  );

  const selectCategory = useCallback((category: string) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_COUNT);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_COUNT);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setVisibleCount(INITIAL_COUNT);
  }, []);

  const showMore = useCallback(() => {
    setVisibleCount((count) => count + LOAD_MORE_COUNT);
  }, []);

  return (
    <section id="gallery" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          badge="Gallery"
          title="A Little Inspiration for Your Next Creation"
          subtitle="Every occasion deserves something special. Explore some of the possibilities and imagine what we could create together!"
        />

        <div className="mx-auto mt-10 w-full max-w-md sm:mt-12">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brown/40"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search by name or description…"
              aria-label="Search the gallery"
              className="w-full rounded-full bg-white py-3 pl-11 pr-11 text-sm text-dark ring-1 ring-brown/10 placeholder:text-dark/40 focus:outline-none focus:ring-2 focus:ring-brown/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-brown/50 transition-colors hover:bg-pink-light hover:text-brown"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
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

        {filteredCookies.length === 0 ? (
          <p className="mt-16 text-center text-dark/60">
            No cookies match &ldquo;{searchQuery}&rdquo;. Try a different keyword.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCookies.map((cookie) => (
              <CookieCard key={cookie.id} cookie={cookie} />
            ))}
          </div>
        )}

        {visibleCount < filteredCookies.length && (
          <div className="mt-10 flex justify-center sm:mt-12">
            <Button type="button" variant="secondary" onClick={showMore}>
              Show More
            </Button>
          </div>
        )}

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
    </section>
  );
}
