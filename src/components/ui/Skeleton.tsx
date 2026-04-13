import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Render as a circle (e.g. avatar placeholder) */
  circle?: boolean;
}

export function Skeleton({ className, circle, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-shimmer bg-border/60 rounded-lg",
        "bg-[length:200%_100%] bg-[linear-gradient(90deg,transparent_33%,rgba(255,255,255,.45)_50%,transparent_67%)]",
        circle && "aspect-square rounded-full",
        className,
      )}
      {...props}
    />
  );
}
