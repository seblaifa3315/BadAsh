"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";

/**
 * "Meet the baker" section — warm, personal copy next to a portrait
 * photo. All text here is placeholder and intended to be swapped for
 * the real baker's story.
 */
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-pink-light py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-peach/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-xl shadow-brown/15">
            <SafeImage
              src="https://images.pexels.com/photos/4149025/pexels-photo-4149025.jpeg?w=1200"
              alt="A friendly baker pulling a tray of freshly baked cookies from the oven in a bright kitchen"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          <motion.div
            animate={{ rotate: [0, 4, 0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 -top-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg shadow-brown/10 sm:-right-6 sm:-top-6"
          >
            <Sparkles className="h-6 w-6 text-pink" />
          </motion.div>

          <div className="absolute -bottom-5 left-6 rounded-2xl bg-white px-5 py-3 shadow-lg shadow-brown/10 sm:left-10">
            <p className="font-heading text-lg italic text-brown">Baked with love ♡</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="order-1 flex flex-col gap-5 lg:order-2"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brown shadow-sm">
            <Heart className="h-4 w-4 fill-pink text-pink" />
            About the Baker
          </span>

          <h2 className="font-heading text-3xl font-semibold text-brown text-balance sm:text-4xl md:text-5xl">
            The Baker Behind the Magic
          </h2>

          <div className="flex flex-col gap-4 text-base text-dark/75 sm:text-lg">
            <p>
              Hi, I&apos;m the creative mind and hands behind BadAsh Cookies!
            </p>
            <p>
              I believe cookies should be more than just a sweet treat. They should be
              part of the memories we create and the moments we celebrate.
            </p>
            <p>
              I love working with customers to turn their ideas into something special.
              Whether it&apos;s a birthday, a wedding, a corporate event, or an idea
              you&apos;ve been dreaming about, every creation is made with care,
              creativity, and lots of love.
            </p>
            <p>
              Because at BadAsh Cookies, no two celebrations have to be the same!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
