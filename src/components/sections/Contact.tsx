"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

const OCCASIONS = [
  "Birthday",
  "Wedding",
  "Baby Shower",
  "Bridal Shower",
  "Corporate Event",
  "Graduation",
  "Holiday",
  "Anniversary",
  "Other",
];

const customOrderSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().min(1, "Email is required.").email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  occasion: z.string().min(1, "Please select an occasion."),
  eventDate: z.string().optional(),
  quantity: z.string().trim().optional(),
  ideaDescription: z
    .string()
    .trim()
    .min(10, "Tell us a bit more about your idea (at least 10 characters).")
    .max(1000, "That's a lot of detail! Please keep it under 1000 characters."),
  additionalDetails: z
    .string()
    .trim()
    .max(1000, "Please keep additional details under 1000 characters.")
    .optional(),
});

type CustomOrderFormValues = z.infer<typeof customOrderSchema>;

const iconMap = { instagram: InstagramIcon, facebook: FacebookIcon } as const;

/**
 * Custom order inquiry form (React Hook Form + Zod) and business contact
 * details. The form does NOT call a real API — see the `onSubmit` handler
 * below for where to wire up a backend or email service (e.g. an API
 * route, Resend, Formspree, etc.) later.
 */
export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CustomOrderFormValues>({
    resolver: zodResolver(customOrderSchema),
    defaultValues: {
      occasion: "",
    },
  });

  const onSubmit = async (data: CustomOrderFormValues) => {
    setStatus("loading");
    try {
      // Validated form data is available here and ready to send — see the
      // integration note below.
      void data;
      // ---------------------------------------------------------------
      // TODO: Backend / email integration point.
      // Replace this simulated delay with a real request, e.g.:
      //   await fetch("/api/custom-order", {
      //     method: "POST",
      //     headers: { "Content-Type": "application/json" },
      //     body: JSON.stringify(data),
      //   });
      // or call an email service (Resend, SendGrid, Formspree, etc.)
      // ---------------------------------------------------------------
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          badge="Custom Order Inquiry"
          title="Let's Create Something Sweet!"
          subtitle="Have an idea for your next celebration? Tell us about it! Whether you know exactly what you want or just have a little inspiration, we'd love to help bring your vision to life."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <p className="text-base text-dark/75 sm:text-lg">
              Whether you have a fully formed idea or just a spark of inspiration,
              I&apos;d love to hear about it — my inbox (and oven) are always open.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm shadow-brown/5 transition-shadow hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink-light text-brown">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-dark/50">Email</p>
                  <p className="font-medium text-brown">{siteConfig.contact.email}</p>
                </div>
              </a>

              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm shadow-brown/5 transition-shadow hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink-light text-brown">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-dark/50">Phone</p>
                  <p className="font-medium text-brown">{siteConfig.contact.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm shadow-brown/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink-light text-brown">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-dark/50">Location</p>
                  <p className="font-medium text-brown">{siteConfig.contact.location}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {siteConfig.social.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap];
                if (!Icon) return null;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brown shadow-sm shadow-brown/5 transition-colors hover:bg-pink hover:text-brown"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="rounded-3xl bg-white p-6 shadow-md shadow-brown/5 ring-1 ring-brown/5 sm:p-8"
          >
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-brown" />
                <h3 className="font-heading text-xl font-medium text-brown">
                  Your idea is on its way!
                </h3>
                <p className="max-w-sm text-sm text-dark/70">
                  Thanks for sharing your idea — this is a placeholder confirmation. In
                  the real site, your request would land straight in our inbox so we
                  can start designing your custom cookies together.
                </p>
                <Button variant="secondary" onClick={() => setStatus("idle")}>
                  Share another idea
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-brown">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      {...register("name")}
                      className="rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                      placeholder="Jane Doe"
                    />
                    {errors.name && (
                      <p id="name-error" className="text-xs text-red-600">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-sm font-medium text-brown">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      {...register("email")}
                      className="rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                      placeholder="jane@example.com"
                    />
                    {errors.email && (
                      <p id="email-error" className="text-xs text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-sm font-medium text-brown">
                      Phone Number <span className="font-normal text-dark/40">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      {...register("phone")}
                      className="rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="occasion" className="text-sm font-medium text-brown">
                      Occasion
                    </label>
                    <select
                      id="occasion"
                      defaultValue=""
                      aria-invalid={!!errors.occasion}
                      aria-describedby={errors.occasion ? "occasion-error" : undefined}
                      {...register("occasion")}
                      className="rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                    >
                      <option value="" disabled>
                        Select an occasion
                      </option>
                      {OCCASIONS.map((occasion) => (
                        <option key={occasion} value={occasion}>
                          {occasion}
                        </option>
                      ))}
                    </select>
                    {errors.occasion && (
                      <p id="occasion-error" className="text-xs text-red-600">
                        {errors.occasion.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="eventDate" className="text-sm font-medium text-brown">
                      Event Date <span className="font-normal text-dark/40">(optional)</span>
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      {...register("eventDate")}
                      className="rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="quantity" className="text-sm font-medium text-brown">
                      Estimated Quantity <span className="font-normal text-dark/40">(optional)</span>
                    </label>
                    <input
                      id="quantity"
                      type="text"
                      {...register("quantity")}
                      className="rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                      placeholder="e.g. 2 dozen"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ideaDescription" className="text-sm font-medium text-brown">
                    Tell Us About Your Cookie Idea
                  </label>
                  <textarea
                    id="ideaDescription"
                    rows={4}
                    aria-invalid={!!errors.ideaDescription}
                    aria-describedby={errors.ideaDescription ? "idea-error" : undefined}
                    {...register("ideaDescription")}
                    className="resize-none rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                    placeholder="Tell us about your event, theme, colors, or anything you have in mind..."
                  />
                  {errors.ideaDescription && (
                    <p id="idea-error" className="text-xs text-red-600">
                      {errors.ideaDescription.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="additionalDetails" className="text-sm font-medium text-brown">
                    Additional Details / Inspiration{" "}
                    <span className="font-normal text-dark/40">(optional)</span>
                  </label>
                  <textarea
                    id="additionalDetails"
                    rows={3}
                    {...register("additionalDetails")}
                    className="resize-none rounded-xl border border-brown/15 bg-cream/40 px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-brown"
                    placeholder="Links to inspiration photos, must-have details, allergies, etc."
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-red-600">
                    Something went wrong. Please try again in a moment.
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="w-full sm:w-fit"
                  icon={
                    isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )
                  }
                >
                  {isSubmitting ? "Sending..." : "Send My Custom Request"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
