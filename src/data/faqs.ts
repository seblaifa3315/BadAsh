import type { FAQItem } from "@/types";

/**
 * FAQ accordion content. Edit questions/answers freely — the Accordion
 * component only cares about `id`, `question`, and `answer`. Answers here
 * are editable placeholders, not confirmed business policy — update them
 * with real pricing, minimums, and timelines before launch.
 */
export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I order custom cookies?",
    answer:
      "Simply fill out the custom order form below with your idea, occasion, and any inspiration you have. We'll follow up to chat through the details and bring your vision to life.",
  },
  {
    id: "faq-2",
    question: "How far in advance should I place an order?",
    answer:
      "We recommend reaching out as early as possible, especially for larger orders or busy seasons like holidays. The more lead time we have, the more room there is to design something truly special together.",
  },
  {
    id: "faq-3",
    question: "Can I send inspiration pictures or my own designs?",
    answer:
      "Absolutely! Inspiration photos, color palettes, Pinterest boards, or your own sketches all help us understand your vision. Just attach them when you reach out, or mention them in the form below.",
  },
  {
    id: "faq-4",
    question: "Can you customize cookies for any event or occasion?",
    answer:
      "Yes! From birthdays and weddings to corporate events and everything in between, we love bringing all kinds of celebrations to life in cookie form. If you have an idea, we'd love to hear it.",
  },
  {
    id: "faq-5",
    question: "Can I choose the colors, shapes, and decorations?",
    answer:
      "Of course — that's the whole idea! We'll work with you on colors, shapes, decorations, and any specific details you have in mind so the final design feels completely yours.",
  },
  {
    id: "faq-6",
    question: "Do you offer cookies with company logos?",
    answer:
      "Yes, we create branded cookies for corporate events, client gifts, and company celebrations. Share your logo and brand colors with us and we'll design cookies to match.",
  },
  {
    id: "faq-7",
    question: "Is there a minimum order quantity?",
    answer:
      "Order minimums can vary depending on the design and occasion. Reach out with your idea and estimated quantity, and we'll let you know what's possible.",
  },
  {
    id: "faq-8",
    question: "How do I receive a quote for my custom cookies?",
    answer:
      "Share your idea, occasion, and estimated quantity through the custom order form below, and we'll follow up with a personalized quote based on your design.",
  },
];
