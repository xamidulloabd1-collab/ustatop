"use client";
import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full h-10 px-3 rounded-xl border border-craft-navy/20 bg-white dark:bg-[#1f303e] dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-craft-yellow",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
