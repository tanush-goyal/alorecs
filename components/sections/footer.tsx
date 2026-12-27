import { Logo } from "@/components/ui/logo";
import { Year } from "@/components/ui/year";
import { cta, footer, menu, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="on-plum bg-plum py-14 text-white">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Logo tone="white" className="h-auto w-[240px]" />
            <p className="mt-5">{footer.text}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-col sm:flex-row sm:gap-7">
              {[...menu, cta].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="flex min-h-11 items-center underline-offset-6 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 text-note">
          © <Year built={new Date().getFullYear()} /> {site.name}
        </p>
      </div>
    </footer>
  );
}
