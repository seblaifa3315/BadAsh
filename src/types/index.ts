/**
 * Shared TypeScript types for the BadAsh Cookies website.
 *
 * Keeping these centralized makes it easy to extend the data files in
 * `src/data/` without hunting through components for inline shapes.
 */

export interface Cookie {
  /** Unique slug, used as a React key and for the lightbox state. */
  id: string;
  /** Display name, e.g. "Wedding Cookies". */
  name: string;
  /**
   * Occasion/category this example belongs to, e.g. "Wedding". Shown as a
   * badge on the card and used to power the gallery's category filter.
   */
  category: string;
  /** Short one/two sentence description shown on the card and in the lightbox. */
  description: string;
  /** Remote or local image URL. */
  image: string;
  /** Alt text for accessibility — falls back to `name` if omitted. */
  alt?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  /** Optional avatar image URL. */
  avatar?: string;
  /** Optional context, e.g. "Birthday order, 2 dozen cookies". */
  context?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  id: string;
  /** Step number as displayed, e.g. "01". */
  step: string;
  title: string;
  description: string;
  /** Icon name resolved to a lucide-react component in the component. */
  icon: "message" | "palette" | "cookie" | "gift";
}

export interface Occasion {
  id: string;
  label: string;
  /** Icon name resolved to a lucide-react component in the component. */
  icon:
    | "cake"
    | "heart"
    | "baby"
    | "gem"
    | "partyPopper"
    | "briefcase"
    | "graduationCap"
    | "giftIcon"
    | "heartHandshake"
    | "package"
    | "sparkle";
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Icon name from lucide-react, resolved in the component. */
  icon: "instagram" | "facebook" | "mail" | "phone";
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  logoText: string;
  nav: NavLink[];
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  social: SocialLink[];
  cta: {
    primary: string;
    secondary: string;
  };
}
