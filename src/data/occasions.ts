import type { Occasion } from "@/types";

/**
 * The occasions BadAsh Cookies designs custom cookies for, shown as chips
 * in the "Custom Cookies" concept section. Add or remove entries freely —
 * icons are resolved from the `icon` key in `CustomCookies.tsx`.
 */
export const occasions: Occasion[] = [
  { id: "birthdays", label: "Birthdays", icon: "cake" },
  { id: "weddings", label: "Weddings", icon: "heart" },
  { id: "baby-showers", label: "Baby Showers", icon: "baby" },
  { id: "bridal-showers", label: "Bridal Showers", icon: "gem" },
  { id: "gender-reveals", label: "Gender Reveals", icon: "partyPopper" },
  { id: "corporate", label: "Corporate Events & Branded Cookies", icon: "briefcase" },
  { id: "graduations", label: "Graduations", icon: "graduationCap" },
  { id: "holidays", label: "Holidays", icon: "giftIcon" },
  { id: "anniversaries", label: "Anniversaries", icon: "heartHandshake" },
  { id: "personalized-gifts", label: "Personalized Gifts", icon: "package" },
  { id: "other", label: "Other Special Occasions", icon: "sparkle" },
];

/**
 * The attributes customers can personalize on any order. Shown as a
 * simple tag row beneath the occasion chips.
 */
export const customizationOptions: string[] = [
  "Colors",
  "Shapes",
  "Decorations",
  "Names",
  "Messages",
  "Logos",
  "Themes",
];
