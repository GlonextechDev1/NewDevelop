"use client";

import type { ReactNode } from "react";

import AuthProvider from "./AuthProvider";
import QueryProvider from "./QueryProvider";
import ThemeProvider from "./ThemeProvider";

/**
 * Composes all client-side providers into a single wrapper.
 * Add new providers here instead of nesting them in layout.tsx.
 *
 * Order matters: outermost provider wraps everything below it.
 *   Theme -> Auth -> Query -> children
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="system">
      <AuthProvider>
        <QueryProvider>{children}</QueryProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
