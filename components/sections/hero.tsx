import { Street } from "@/components/street/street";
import { Button } from "@/components/ui/button";
import { cta, hero } from "@/lib/content";

export function Hero() {
  return (
    <section>
      <div className="wrap flex flex-col items-center gap-5 pt-8 pb-11 text-center sm:pt-10">
        <h1 className="max-w-[12em] text-headline">{hero.heading}</h1>
        <p className="max-w-[36em] text-intro text-balance">{hero.text}</p>
        <Button asChild>
          <a href={cta.href}>{cta.label}</a>
        </Button>
      </div>
      <Street />
    </section>
  );
}
