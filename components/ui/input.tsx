import { cn } from "@/lib/cn";
import type { ComponentProps } from "react";

export const fieldStyle =
  "w-full min-w-0 rounded-xl border-[1.5px] border-soft-plum bg-white px-4 py-2.5 text-body outline-offset-1 transition-colors duration-200 hover:border-plum aria-invalid:border-dark-red";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldStyle, "h-12", className)} {...props} />;
}
