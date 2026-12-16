"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/ui/SafeImage";
import { siteConfig } from "@/data/site";

/**
 * Above-the-fold hero: badge, big playful headline, supporting copy,
 * two CTAs, and a large hero cookie photo with floating decorative
 * accents. Text/image stack naturally on mobile.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-pink-light via-cream to-cream pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Decorative background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-peach/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-pink/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-start gap-6 text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brown shadow-sm">
            <Sparkles className="h-4 w-4 text-pink" />
            {siteConfig.tagline}
          </span>

          <h1 className="font-heading text-4xl font-semibold leading-tight text-brown text-balance sm:text-5xl md:text-6xl">
            Your Idea. Your Cookies.
            <br />
            Your Way.
          </h1>

          <p className="max-w-md text-base text-dark/70 sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" variant="primary">
              {siteConfig.cta.primary}
            </Button>
            <Button href="#gallery" variant="secondary">
              {siteConfig.cta.secondary}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] shadow-2xl shadow-brown/20 sm:rounded-[3rem]">
            <SafeImage
              src="https://images.pexels.com/photos/20526713/pexels-photo-20526713.jpeg?cs=srgb&fm=jpg&w=1600"
              alt="Beautifully decorated custom cookies featuring hand-piped initials and a special date"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          {/* Floating decorative badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-6 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-lg shadow-brown/10 sm:-left-8"
          >
            <Heart className="h-4 w-4 fill-pink text-pink" />
            <span className="text-sm font-semibold text-brown">Made with Love</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 bottom-8 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-lg shadow-brown/10 sm:-right-6"
          >
            <Star className="h-4 w-4 fill-peach text-peach" />
            <span className="text-sm font-semibold text-brown">5-Star Rated</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
