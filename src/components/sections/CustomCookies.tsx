"use client";

import { motion } from "framer-motion";
import {
  Baby,
  Briefcase,
  Cake,
  Gem,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Package,
  PartyPopper,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { customizationOptions, occasions } from "@/data/occasions";
import type { Occasion } from "@/types";

const iconMap: Record<Occasion["icon"], LucideIcon> = {
  cake: Cake,
  heart: Heart,
  baby: Baby,
  gem: Gem,
  partyPopper: PartyPopper,
  briefcase: Briefcase,
  graduationCap: GraduationCap,
  giftIcon: Gift,
  heartHandshake: HeartHandshake,
  package: Package,
  sparkle: Sparkle,
};

/**
 * Explains the core business concept — BadAsh Cookies isn't a fixed menu
 * bakery, it designs custom cookies around each customer's idea. Lists the
 * occasions we design for and the details customers can personalize.
 */
export default function CustomCookies() {
  return (
    <section id="custom-cookies" className="relative overflow-hidden bg-pink-light py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-peach/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          badge="Custom Cookies"
          title="Not a Menu. A Conversation."
          subtitle="BadAsh Cookies isn't a traditional bakery with a fixed lineup. You bring the idea — a theme, an event, a color palette, a half-formed thought — and we design cookies made specifically for you."
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3 sm:mt-16">
          {occasions.map((occasion, index) => {
            const Icon = iconMap[occasion.icon];
            return (
              <motion.span
                key={occasion.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.04 }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-brown shadow-sm shadow-brown/5 ring-1 ring-brown/5"
              >
                <Icon className="h-4 w-4 text-pink" />
                {occasion.label}
              </motion.span>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mx-auto mt-12 max-w-2xl rounded-3xl bg-white/70 p-6 text-center shadow-sm shadow-brown/5 sm:mt-16 sm:p-8"
        >
          <p className="font-heading text-lg text-brown sm:text-xl">
            Request your own colors, shapes, decorations, names, messages, logos, and themes.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {customizationOptions.map((option) => (
              <span
                key={option}
                className="rounded-full bg-pink-light px-3.5 py-1.5 text-xs font-semibold text-brown sm:text-sm"
              >
                {option}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
