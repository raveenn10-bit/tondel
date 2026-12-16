import { BadgePercent, Cable, Camera, Cctv, Headphones, Laptop, Mouse, Printer, Refrigerator, Smartphone, Speaker, Watch, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = { BadgePercent, Cable, Camera, Cctv, Headphones, Laptop, Mouse, Printer, Refrigerator, Smartphone, Speaker, Watch };

export function CategoryIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const Icon = icons[name] || Smartphone;
  return <Icon className={className} strokeWidth={1.6} />;
}
