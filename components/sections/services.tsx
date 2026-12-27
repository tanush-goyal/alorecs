import { menu, services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" aria-label={menu[0].label} className="band bg-cream">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:gap-18">
        {services.map((service) => (
          <div key={service.title} className="border-t-2 border-red pt-5">
            <h2 className="text-item">{service.title}</h2>
            <p className="mt-2 max-w-[44ch] text-body">{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
