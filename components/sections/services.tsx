import { Check } from "@untitledui/icons";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="band bg-cream">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-18 gap-y-6 lg:grid-cols-2">
          <div>
            <h2 id="services-heading" className="text-section">
              {services.heading}
            </h2>
            <p className="mt-5 max-w-[30em] text-intro font-semibold">{services.lead}</p>
          </div>
          <div className="grid max-w-[38em] grid-cols-[minmax(0,1fr)] gap-4 text-body lg:pt-1.5">
            {services.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <h3 className="mt-14 text-item lg:mt-18">{services.listHeading}</h3>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-18 gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:gap-x-18 lg:gap-y-12">
          {services.groups.map((group, i) => (
            <div key={group.title} className="border-t-2 border-red pt-5">
              <h4 id={`service-${i}`} className="text-[1.375rem] leading-tight font-bold text-balance">
                {group.title}
              </h4>
              <ul role="list" aria-labelledby={`service-${i}`} className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-2.5 text-body">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden className="mt-[0.2em] size-5 shrink-0 text-red" strokeWidth={2.5} />
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
