import { GROUND, Shop } from "@/components/street/shop";
import { contact, site } from "@/lib/content";
import { EnquiryForm } from "./enquiry-form";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="band bg-sky !pb-0">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-18 gap-y-8 lg:grid-cols-[1fr_minmax(0,560px)] lg:grid-rows-[auto_1fr]">
        <div>
          <h2 id="contact-heading" className="text-section">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-[30em] text-intro">{contact.text}</p>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pb-24">
          <EnquiryForm />
        </div>
        <svg
          role="img"
          aria-label={`The ${site.name} shop, with an Open sign on the door`}
          viewBox={`0 0 332 ${GROUND}`}
          className="mx-auto h-auto w-full max-w-[420px] self-end lg:mx-0"
        >
          <Shop
            name={site.name}
            x={10}
            width={312}
            height={330}
            wall="#ffffff"
            awning="#e9503f"
            display="ledgers"
            openSign
            signSize={20}
          />
        </svg>
      </div>
    </section>
  );
}
