import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

type StatusVariant = "success" | "warning" | "error" | "info" | "neutral";

const dotColors: Record<StatusVariant, string> = {
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-trust",
  neutral: "bg-muted-foreground",
};

const labelColors: Record<StatusVariant, string> = {
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  info: "text-trust",
  neutral: "text-muted-foreground",
};

export interface StatusCardProps {
  icon?: LucideIcon;
  title: string;
  statusLabel: string;
  status: StatusVariant;
  children?: ReactNode;
  className?: string;
}

export default function StatusCard({
  icon: Icon,
  title,
  statusLabel,
  status,
  children,
  className,
}: StatusCardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-tight">
        <div className="flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm">
            {Icon && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-pale text-secondary">
                <Icon size={18} />
              </div>
            )}
            <span className="text-sm font-semibold text-foreground">{title}</span>
          </div>
          <span className={cn("flex items-center gap-xs text-xs font-semibold", labelColors[status])}>
            <span className={cn("inline-block h-2 w-2 rounded-full", dotColors[status])} />
            {statusLabel}
          </span>
        </div>
        {children}
      </CardContent>
    </Card>
  );
}
