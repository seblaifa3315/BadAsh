import type { Testimonial } from "@/types";

/**
 * Customer testimonials shown in the Reviews section. Fully data-driven —
 * add, remove, or edit entries here. `avatar` is optional; omit it to show
 * an initials-based placeholder instead.
 */
export const testimonials: Testimonial[] = [
  {
    id: "sarah-m",
    name: "Sarah M.",
    rating: 5,
    quote:
      "I wanted something special for my daughter's birthday, and the cookies turned out even better than I imagined!",
    context: "Birthday order",
  },
  {
    id: "jessica-r",
    name: "Jessica R.",
    rating: 5,
    quote:
      "The cookies were absolutely beautiful and matched our wedding theme perfectly.",
    context: "Wedding order",
  },
  {
    id: "daniel-k",
    name: "Daniel K.",
    rating: 5,
    quote:
      "We ordered custom cookies with our company logo for an event, and they were a huge hit!",
    context: "Corporate event",
  },
  {
    id: "emily-t",
    name: "Emily T.",
    rating: 5,
    quote:
      "I sent an inspiration picture for my baby shower, and BadAsh Cookies brought it to life perfectly!",
    context: "Baby shower order",
  },
];
