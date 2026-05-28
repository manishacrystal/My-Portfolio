import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-[8px] border border-[var(--border)] bg-white/6 px-4 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]",
        "placeholder:text-[var(--muted)]",
        className,
      )}
      {...props}
    />
  );
}
