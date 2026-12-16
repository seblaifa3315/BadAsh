import type { HowItWorksStep } from "@/types";

/**
 * The four-step custom ordering process shown in the "How It Works"
 * section. Edit freely — icons are resolved from the `icon` key in
 * `HowItWorks.tsx`.
 */
export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "share-your-idea",
    step: "01",
    title: "Share Your Idea",
    description:
      "Tell us about your event, theme, and what you have in mind. You can even send us inspiration pictures!",
    icon: "message",
  },
  {
    id: "design-together",
    step: "02",
    title: "Let's Design Together",
    description:
      "We'll discuss your preferences, colors, shapes, decorations, and all the little details.",
    icon: "palette",
  },
  {
    id: "we-create",
    step: "03",
    title: "We Create Your Cookies",
    description:
      "Once everything is agreed upon, we'll bring your custom cookie design to life.",
    icon: "cookie",
  },
  {
    id: "enjoy",
    step: "04",
    title: "Enjoy Your Sweet Creation",
    description: "Your personalized cookies are ready for your special occasion!",
    icon: "gift",
  },
];
