"use client";

import { Menu01 } from "@untitledui/icons";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cta, menu, site } from "@/lib/content";

export function Header() {
  // After choosing a link, let the page move there instead of returning focus to the menu button.
  const chose = useRef(false);

  return (
    <header className="sticky top-0 z-30 bg-sky">
      <div className="wrap @container">
        <div className="flex items-center justify-between gap-3 py-3 lg:py-4">
          <a href="#top" className="flex min-h-11 items-center text-[1.75rem] leading-none font-bold">
            {site.name}
          </a>
          <div className="flex items-center gap-2 lg:gap-7">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex gap-7">
                {menu.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex min-h-11 items-center text-label underline-offset-6 hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {/* Makes way for the menu button when text is enlarged on a small screen. */}
            <Button asChild variant="plum" size="menu" className="@max-[18.5rem]:hidden">
              <a href={cta.href}>{cta.label}</a>
            </Button>
            <Sheet>
              <SheetTrigger
                aria-label="Open menu"
                className="-mr-2 grid size-11 place-items-center rounded-full lg:hidden"
                onClick={() => void (chose.current = false)}
              >
                <Menu01 aria-hidden className="size-7" />
              </SheetTrigger>
              <SheetContent
                title="Menu"
                onCloseAutoFocus={(event) => {
                  if (chose.current) event.preventDefault();
                }}
              >
                <nav aria-label="Menu" className="mt-4">
                  <ul>
                    {menu.map((item) => (
                      <li key={item.href}>
                        <SheetClose asChild>
                          <a
                            href={item.href}
                            onClick={() => void (chose.current = true)}
                            className="flex min-h-14 items-center text-item font-bold underline-offset-6 hover:underline"
                          >
                            {item.label}
                          </a>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
