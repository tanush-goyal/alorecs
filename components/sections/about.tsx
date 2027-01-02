import Image from "next/image";
import photo from "@/assets/anupa-goyal.webp";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="who-we-are" aria-labelledby="about-heading" className="on-plum band bg-plum text-white">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-18">
        <div>
          <h2 id="about-heading" className="text-section">
            {about.heading}
          </h2>
          <p className="mt-5 max-w-[24em] text-item font-semibold text-balance">{about.lead}</p>
          <p className="mt-5 max-w-[34em] text-intro">{about.text}</p>
        </div>
        <figure className="w-full max-w-[390px]">
          <Image src={photo} alt={about.photo} className="h-auto w-full rounded-[20px]" />
          <figcaption className="mt-4 text-intro font-semibold">{about.name}</figcaption>
        </figure>
      </div>
    </section>
  );
}
