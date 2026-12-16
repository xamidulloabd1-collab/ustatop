import { cn } from "@/lib/utils";

export function LogoIcon({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="UstaTop icon"
    >
      {/* Location pin shape */}
      <path
        d="M32 4C20.954 4 12 12.954 12 24c0 13.5 20 36 20 36s20-22.5 20-36C52 12.954 43.046 4 32 4z"
        fill="#F4B942"
      />
      {/* Inner circle */}
      <circle cx="32" cy="24" r="13" fill="#183B56" />
      {/* Craftsmanship hammer + checkmark */}
      <path
        d="M25 27.5l4.5 4.5L39 22.5"
        stroke="#F4B942"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle connection dot */}
      <circle cx="32" cy="52" r="2.5" fill="#183B56" opacity="0.4" />
    </svg>
  );
}

export function LogoFull({
  className,
  size = 36,
  variant = "dark",
}: {
  className?: string;
  size?: number;
  variant?: "dark" | "light";
}) {
  const textColor = variant === "dark" ? "text-craft-navy" : "text-white";
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <LogoIcon size={size} />
      <span className={cn("font-heading font-bold text-lg leading-none", textColor)}>
        Usta<span className="text-craft-yellow">Top</span>
      </span>
    </div>
  );
}
