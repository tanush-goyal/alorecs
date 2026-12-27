import { cn } from "@/lib/cn";
import type { ComponentProps } from "react";
import { fieldStyle } from "./input";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(fieldStyle, "min-h-32 resize-y", className)} {...props} />;
}
