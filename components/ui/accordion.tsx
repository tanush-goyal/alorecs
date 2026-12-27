"use client";

import { Minus, Plus } from "@untitledui/icons";
import { Accordion as Primitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";

export function Accordion(props: ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

export function AccordionItem(props: ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item className="border-b-2 border-pale-plum first:border-t-2" {...props} />;
}

export function AccordionTrigger({ children }: { children: ReactNode }) {
  return (
    <Primitive.Header>
      <Primitive.Trigger className="group flex w-full items-center justify-between gap-5 rounded-lg py-5 text-left text-intro font-semibold underline-offset-4 hover:underline">
        {children}
        <Plus aria-hidden className="size-6 shrink-0 group-data-[state=open]:hidden" />
        <Minus aria-hidden className="size-6 shrink-0 group-data-[state=closed]:hidden" />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

export function AccordionContent({ children }: { children: ReactNode }) {
  return (
    <Primitive.Content forceMount className="answer">
      <div className="overflow-hidden">
        <div className="max-w-[62ch] pb-6">{children}</div>
      </div>
    </Primitive.Content>
  );
}
