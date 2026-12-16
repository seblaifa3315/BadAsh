import type { SiteConfig } from "@/types";

/**
 * Central place for all business information, branding text, navigation,
 * and contact details. Update this file to rebrand the site — nothing
 * here should need to touch component code.
 */
export const siteConfig: SiteConfig = {
  name: "BadAsh Cookies",
  logoText: "BadAsh Cookies",
  tagline: "Made Just for You ♡",
  description:
    "From birthdays and weddings to baby showers and special celebrations, we create custom cookies designed around your ideas. You dream it, we bake it!",
  nav: [
    { label: "Home", href: "#home" },
    { label: "Custom Cookies", href: "#custom-cookies" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    email: "hello@badashcookies.com",
    phone: "(555) 123-4567",
    location: "Portland, Oregon",
  },
  social: [
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  ],
  cta: {
    primary: "Create Your Custom Cookies",
    secondary: "Get Inspired",
  },
};
