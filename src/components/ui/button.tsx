import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-50",
        "hover:-translate-y-0.5 active:translate-y-0",
        variant === "primary" &&
          "border-transparent bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] text-[#041018] shadow-[0_18px_46px_rgba(79,227,193,0.22)] hover:shadow-[0_22px_62px_rgba(122,167,255,0.24)]",
        variant === "secondary" &&
          "border-[var(--border)] bg-white/8 text-[var(--foreground)] backdrop-blur-xl hover:border-white/24 hover:bg-white/12",
        variant === "ghost" &&
          "border-transparent bg-transparent text-[var(--muted)] hover:bg-white/8 hover:text-[var(--foreground)]",
        size === "sm" && "h-9 px-4 text-sm",
        size === "md" && "h-11 px-5 text-sm",
        size === "lg" && "h-13 px-6 text-base",
        size === "icon" && "h-11 w-11 px-0",
        className,
      )}
      {...props}
    />
  );
}
