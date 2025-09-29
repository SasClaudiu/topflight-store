import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ } from "@/lib/types";

type FAQSectionProps = {
  faqs: FAQ[];
};

const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
  return (
    <section className="w-full py-16 bg-slate-50">
      <div className="container px-6 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground">
            Find answers to common questions about our products and services
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="bg-white mb-4 rounded-2xl px-6 shadow-[0_2px_15px_-3px_rgb(0,0,0,0.07),0_10px_20px_-2px_rgb(0,0,0,0.04)]"
            >
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="font-medium text-lg">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
