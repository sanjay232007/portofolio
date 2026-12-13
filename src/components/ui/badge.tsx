import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = { neutral: "text-muted-foreground", success: "text-success", warning: "text-warning", error: "text-destructive" };

export function Badge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: keyof typeof tones }) {
  return <span className={cn("inline-flex rounded-full border border-border bg-card px-3 py-1 font-mono text-xs", tones[tone], className)} {...props} />;
}
