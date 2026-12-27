import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { questions } from "@/lib/content";

export function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-heading" className="band bg-white">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-18">
        <h2 id="questions-heading" className="text-section">
          {questions.heading}
        </h2>
        <Accordion type="single" collapsible>
          {questions.items.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
