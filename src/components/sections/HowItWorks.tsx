"use client";

import { motion } from "framer-motion";
import { Cookie as CookieIcon, Gift, MessageCircle, Palette, type LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { howItWorksSteps } from "@/data/howItWorks";
import type { HowItWorksStep } from "@/types";

const iconMap: Record<HowItWorksStep["icon"], LucideIcon> = {
  message: MessageCircle,
  palette: Palette,
  cookie: CookieIcon,
  gift: Gift,
};

/**
 * Explains the custom ordering process as four numbered steps. Content
 * comes entirely from `src/data/howItWorks.ts`.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          badge="How It Works"
          title="From Your Idea to Something Sweet"
          subtitle="Creating your custom cookies is easy! Here's how we bring your vision to life."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="relative flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-md shadow-brown/5 ring-1 ring-brown/5 transition-shadow hover:shadow-xl hover:shadow-brown/10"
              >
                <span className="font-heading text-4xl font-semibold text-pink/60">
                  {step.step}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-light text-brown">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-heading text-lg font-medium text-brown">{step.title}</h3>
                <p className="text-sm text-dark/70">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-12 flex justify-center sm:mt-16"
        >
          <Button href="#contact" variant="primary">
            Request a Custom Order
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
