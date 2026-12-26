import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function CategoryIcon({
  name,
  className,
  size = 24,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const iconsMap = Icons as unknown as Record<string, LucideIcon>;
  const Icon = iconsMap[name] || Icons.Wrench;
  return <Icon className={cn(className)} size={size} strokeWidth={1.8} />;
}
