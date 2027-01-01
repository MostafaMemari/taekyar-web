import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/shared/json-ld";
import { ReferenceSectionHead } from "@/components/reference/reference-ui";
import { faqJsonLd, type PublicFaq } from "@/lib/site/faq";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  faqs: Pick<PublicFaq, "question" | "answer">[];
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
  accordionClassName?: string;
}

export function FaqJsonLd({ faqs }: { faqs: Pick<PublicFaq, "question" | "answer">[] }) {
  if (faqs.length === 0) return null;
  return <JsonLd data={faqJsonLd(faqs.map((faq, index) => ({ id: index, ...faq })))} />;
}

export function FaqSection({ faqs, eyebrow, title, description, id, className, accordionClassName }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <div id={id} className={cn("scroll-mt-24", className)}>
      <FaqJsonLd faqs={faqs} />
      <ReferenceSectionHead eyebrow={eyebrow} title={title} description={description} />
      <Accordion
        type="multiple"
        className={cn("grid grid-cols-1 items-start gap-4", accordionClassName)}
      >
        {faqs.map(({ question, answer }, index) => (
          <AccordionItem
            key={`${question}-${index}`}
            value={`faq-${index + 1}`}
            className="rounded-[22px] border border-[var(--line)] bg-[var(--surface)] px-5 py-1 shadow-none ring-0 transition-colors hover:translate-y-0 hover:border-[var(--ink)] hover:shadow-none data-[state=open]:shadow-none data-[state=open]:ring-0 sm:px-6"
          >
            <AccordionTrigger className="min-h-12 py-4 text-[15px] font-extrabold hover:text-[var(--red)] data-[state=open]:text-[var(--red)] [&>span]:bg-[var(--surface2)] [&>span]:text-[var(--muted-text)] group-data-[state=open]:[&>span]:bg-[var(--red)] group-data-[state=open]:[&>span]:text-white">
              {question}
            </AccordionTrigger>
            <AccordionContent className="pb-5 leading-8 text-[var(--muted-text)]">{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
