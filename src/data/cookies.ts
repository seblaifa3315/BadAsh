import type { Cookie } from "@/types";

/**
 * Gallery content — a portfolio of custom cookie EXAMPLES for inspiration,
 * not a fixed product menu. Each entry powers both the gallery grid card
 * and the lightbox modal, and its `category` powers the filter chips.
 * Update names, descriptions, categories, or swap the `image` URL to
 * rebrand without touching any component code.
 *
 * Images are sourced from Unsplash / Pexels (free licenses) and are safe
 * to replace with real photos of past custom orders at any time.
 */
export const cookies: Cookie[] = [
  {
    id: "birthday",
    name: "Birthday Cookies",
    category: "Birthday",
    description:
      "Playful, colorful designs that turn any birthday into a celebration worth remembering — ages 1 to 100.",
    image:
      "https://images.unsplash.com/photo-1697378594987-c4ce0b08aecb?fm=jpg&q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "wedding",
    name: "Wedding Cookies",
    category: "Wedding",
    description:
      "Elegant favors featuring your initials and wedding date — a sweet keepsake your guests will love.",
    image:
      "https://images.pexels.com/photos/20526713/pexels-photo-20526713.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "baby-shower",
    name: "Baby Shower Cookies",
    category: "Baby Shower",
    description:
      "Sweet onesies, florals, and pastel details designed to welcome the newest little one.",
    image:
      "https://images.pexels.com/photos/7184201/pexels-photo-7184201.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "bridal-shower",
    name: "Bridal Shower Cookies",
    category: "Bridal Shower",
    description:
      "Delicate, hand-painted florals perfect for celebrating the bride-to-be in style.",
    image:
      "https://images.pexels.com/photos/7167286/pexels-photo-7167286.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "corporate",
    name: "Corporate & Logo Cookies",
    category: "Corporate",
    description:
      "Branded cookies featuring your company logo and colors — a memorable treat for events and clients.",
    image:
      "https://images.pexels.com/photos/17517614/pexels-photo-17517614.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "holiday",
    name: "Holiday Cookies",
    category: "Holiday",
    description:
      "Festive shapes and seasonal details to spread the cheer, whatever the holiday calls for.",
    image:
      "https://images.pexels.com/photos/5623619/pexels-photo-5623619.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "graduation",
    name: "Graduation Cookies",
    category: "Graduation",
    description:
      "A sweet way to say congrats — gifted in a box your favorite graduate will love opening.",
    image:
      "https://images.pexels.com/photos/17517625/pexels-photo-17517625.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "personalized-name",
    name: "Personalized Name Cookies",
    category: "Personalized",
    description:
      "Spell out names, initials, or sweet messages — custom lettering makes any cookie uniquely yours.",
    image:
      "https://images.pexels.com/photos/5898313/pexels-photo-5898313.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "anniversary",
    name: "Anniversary Cookies",
    category: "Anniversary",
    description:
      "Romantic, heartfelt designs to celebrate another year of your favorite love story.",
    image:
      "https://images.pexels.com/photos/898323/pexels-photo-898323.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "gender-reveal",
    name: "Gender Reveal Cookies",
    category: "Gender Reveal",
    description:
      "Pink or blue? Build the surprise into every bite with cookies made for the big reveal.",
    image:
      "https://images.unsplash.com/photo-1680824564256-23b8ed3ab519?fm=jpg&q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "themed-party",
    name: "Themed Party Cookies",
    category: "Themed Party",
    description:
      "From favorite characters to color palettes, we design cookies that match any party theme.",
    image:
      "https://images.pexels.com/photos/752499/pexels-photo-752499.jpeg?cs=srgb&fm=jpg&w=1400",
  },
  {
    id: "custom-gift",
    name: "Custom Gift Cookies",
    category: "Gift",
    description:
      "Beautifully packaged, one-of-a-kind cookies made to say thank you, congrats, or just because.",
    image:
      "https://images.pexels.com/photos/7180263/pexels-photo-7180263.jpeg?cs=srgb&fm=jpg&w=1400",
  },
];
