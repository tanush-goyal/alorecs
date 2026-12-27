import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center rounded-full text-center font-semibold transition-colors duration-200",
  {
    variants: {
      variant: {
        red: "bg-red text-white hover:bg-dark-red aria-disabled:bg-dark-red",
        plum: "bg-plum text-white hover:bg-white hover:text-plum",
      },
      size: { default: "px-[30px] py-4 text-button", menu: "px-5 py-3 text-label" },
    },
    defaultVariants: { variant: "red", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
