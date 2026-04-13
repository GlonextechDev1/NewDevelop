"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export default function NavigationProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setLoading(true);
    setVisible(true);

    const done = setTimeout(() => setLoading(false), 150);
    const hide = setTimeout(() => setVisible(false), 500);

    return () => {
      clearTimeout(done);
      clearTimeout(hide);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="absolute inset-x-0 top-0 z-30 h-0.5 overflow-hidden bg-border/30">
      <div
        className={cn(
          "h-full bg-primary transition-all duration-300 ease-out",
          loading ? "w-3/4" : "w-full",
        )}
      />
    </div>
  );
}
