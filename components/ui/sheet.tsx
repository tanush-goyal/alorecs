"use client";

import { XClose } from "@untitledui/icons";
import { Dialog } from "radix-ui";
import type { ComponentProps } from "react";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  title,
  children,
  ...props
}: ComponentProps<typeof Dialog.Content> & { title: string }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="shade fixed inset-0 z-40 bg-plum/60" />
      <Dialog.Content
        aria-describedby={undefined}
        className="panel fixed inset-y-0 right-0 z-50 flex w-4/5 max-w-sm flex-col overflow-y-auto bg-sky p-5 text-plum"
        {...props}
      >
        <div className="flex items-center justify-between">
          <Dialog.Title className="text-intro">{title}</Dialog.Title>
          <Dialog.Close aria-label="Close menu" className="grid size-11 place-items-center rounded-full">
            <XClose aria-hidden className="size-7" />
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
