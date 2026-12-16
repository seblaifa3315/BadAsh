import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";

/**
 * FAQ section. Questions/answers are data-driven from
 * `src/data/faqs.ts`; the interactive accordion behavior lives in
 * `components/ui/Accordion.tsx`.
 */
export default function FAQ() {
  return (
    <section id="faq" className="bg-pink-light py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading badge="FAQ" title="Got Questions? We've Got Answers!" />

        <div className="mt-12 sm:mt-16">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
