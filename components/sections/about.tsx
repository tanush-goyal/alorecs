import { Desk } from "@/components/street/desk";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="who-we-are" aria-labelledby="about-heading" className="on-plum band bg-plum text-white">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-18">
        <div>
          <h2 id="about-heading" className="text-section">
            {about.heading}
          </h2>
          <p className="mt-5 max-w-[24em] text-item font-semibold text-balance">{about.lead}</p>
          <p className="mt-5 max-w-[34em] text-intro">{about.text}</p>
        </div>
        <Desk label={about.picture} className="h-auto w-full max-w-[520px] lg:justify-self-end" />
      </div>
    </section>
  );
}
