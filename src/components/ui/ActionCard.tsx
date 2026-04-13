import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/Card";

export interface ActionCardProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action: ReactNode;
  className?: string;
}

export default function ActionCard({
  icon: Icon,
  title,
  description,
  action,
  className,
}: ActionCardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-md">
        <div className="flex items-start gap-md">
          {Icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-pale text-secondary">
              <Icon size={20} />
            </div>
          )}
          <div className="flex flex-col gap-xs">
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            {description && (
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {description}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-sm">{action}</div>
      </CardContent>
    </Card>
  );
}
