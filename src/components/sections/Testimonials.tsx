"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

/**
 * Social proof section. Fully data-driven from
 * `src/data/testimonials.ts` — add/remove cards without touching this
 * component.
 */
export default function Testimonials() {
  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          badge="Reviews"
          title="Sweet Words From Happy Customers"
          subtitle="Don't just take our word for it!"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-md shadow-brown/5 ring-1 ring-brown/5 transition-shadow hover:shadow-xl hover:shadow-brown/10"
            >
              <Quote className="h-7 w-7 text-pink" />

              <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating ? "fill-peach text-peach" : "text-brown/15"
                    }`}
                  />
                ))}
              </div>

              <p className="flex-1 text-sm text-dark/75 sm:text-base">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-light font-heading text-sm font-medium text-brown">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading text-sm font-medium text-brown">
                    {testimonial.name}
                  </p>
                  {testimonial.context && (
                    <p className="text-xs text-dark/50">{testimonial.context}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
