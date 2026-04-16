"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchDemoHealth } from "@/services/demoClient";

export default function DemoPanel() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["demo-health"],
    queryFn: fetchDemoHealth,
  });

  const status = isLoading
    ? "\u2026"
    : isError
      ? "error"
      : data?.ok
        ? "ready"
        : "error";

  return (
    <section
      className="border-border bg-background border-t px-6 pt-7 pb-10"
      aria-label="Modular structure validation"
    >
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="text-muted-foreground mb-2 text-[11px] font-semibold tracking-[0.1em] uppercase">
          PD-50 &middot; Feature module
        </p>
        <p className="text-secondary mb-1.5 text-[15px] font-semibold">
          Demo feature loaded from features/demo
        </p>
        <p
          className="text-foreground-secondary text-[13px]"
          data-testid="demo-module-status"
        >
          Service stub: {status}
        </p>
      </div>
    </section>
  );
}
