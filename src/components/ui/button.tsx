import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ComponentProps<"button"> & { variant?: "primary" | "outline" };

export function Button({ type = "button", variant = "primary", className, ...props }: ButtonProps) {
  return <button type={type} className={cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    variant === "primary"
      ? "border-transparent bg-primary text-primary-foreground enabled:hover:bg-primary-hover"
      : "border-input bg-card text-foreground enabled:hover:bg-secondary",
    className,
  )} {...props} />;
}
