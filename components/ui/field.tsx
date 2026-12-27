import { cn } from "@/lib/cn";
import { Label } from "radix-ui";
import type { ComponentProps } from "react";

export function Field({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

export function FieldLabel({ className, ...props }: ComponentProps<typeof Label.Root>) {
  return <Label.Root className={cn("text-label font-semibold", className)} {...props} />;
}

export function FieldError({ className, children, ...props }: ComponentProps<"p">) {
  if (!children) return null;
  return (
    <p className={cn("text-label text-dark-red", className)} {...props}>
      {children}
    </p>
  );
}
