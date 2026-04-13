"use client";

import { Badge, type BadgeProps } from "@/components/ui/Badge";

const appEnv = process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV;

interface EnvConfig {
  label: string;
  variant: BadgeProps["variant"];
}

function getEnvConfig(): EnvConfig {
  switch (appEnv) {
    case "staging":
      return { label: "STAGING", variant: "staging" };
    default:
      return { label: "DEV", variant: "warning" };
  }
}

export default function EnvironmentBadge() {
  if (appEnv === "production") return null;

  const { label, variant } = getEnvConfig();

  return (
    <Badge variant={variant} dot>
      {label}
    </Badge>
  );
}
