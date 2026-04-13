import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export interface SummaryCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
  className?: string;
}

export default function SummaryCard({
  icon: Icon,
  label,
  value,
  trend,
  className,
}: SummaryCardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex items-center gap-md">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-pale text-secondary">
          <Icon size={22} />
        </div>
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
          <div className="flex items-baseline gap-sm">
            <span className="text-2xl font-bold text-foreground">{value}</span>
            {trend && (
              <span className={cn("text-xs font-semibold", trend.startsWith("+") ? "text-success" : trend.startsWith("-") ? "text-error" : "text-muted-foreground")}>
                {trend}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
