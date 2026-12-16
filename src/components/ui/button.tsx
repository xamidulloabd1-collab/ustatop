"use client";
import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-craft-yellow focus:ring-offset-2 dark:focus:ring-offset-[#17242E] disabled:opacity-50 disabled:pointer-events-none btn-press";
    const variants = {
      primary: "bg-craft-yellow text-craft-navy hover:bg-yellow-400 hover:shadow-md",
      secondary: "bg-craft-navy text-white hover:bg-[#0f2a3f] hover:shadow-md",
      outline: "border border-craft-navy/30 text-craft-navy hover:bg-craft-navy/5 dark:text-white dark:border-white/20 dark:hover:bg-white/10",
      ghost: "text-craft-navy hover:bg-craft-navy/5 dark:text-white dark:hover:bg-white/10",
      danger: "bg-red-600 text-white hover:bg-red-700",
    };
    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    };
    return <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />;
  }
);
Button.displayName = "Button";
