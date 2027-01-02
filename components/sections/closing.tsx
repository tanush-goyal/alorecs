import { Button } from "@/components/ui/button";
import { closing, cta } from "@/lib/content";

export function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="band bg-yellow">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-18 gap-y-6 lg:grid-cols-2">
        <h2 id="closing-heading" className="max-w-[11em] text-section">
          {closing.heading}
        </h2>
        <div className="grid max-w-[38em] grid-cols-[minmax(0,1fr)] gap-4 text-body lg:pt-1.5">
          {closing.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Button asChild className="mt-3 justify-self-start">
            <a href={cta.href}>{cta.label}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
