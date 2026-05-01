import type { ReactNode } from "react";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export interface DashboardCardProps {
  title?: string;
  headerActions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function DashboardCard({
  title,
  headerActions,
  footer,
  children,
  className,
}: DashboardCardProps) {
  const hasHeader = title || headerActions;

  return (
    <Card className={cn("border border-border/60 shadow-md", className)}>
      {hasHeader && (
        <CardHeader className="flex-row items-center justify-between gap-sm">
          {title && <CardTitle>{title}</CardTitle>}
          {headerActions && (
            <div className="flex items-center gap-sm">{headerActions}</div>
          )}
        </CardHeader>
      )}
      <CardContent>{children}</CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}
