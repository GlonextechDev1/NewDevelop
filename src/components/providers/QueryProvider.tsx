/**
 * QueryProvider — TanStack Query client mount.
 *
 * Mounted in the protected layout so client components can use the
 * `useProfile` / future `useX` hooks. Server components continue to call
 * the API layer directly and do not depend on this provider.
 *
 * QueryClient is created **inside** a `useState` initializer so each
 * server-rendered request gets its own client (per the TanStack Query
 * Next.js App Router guidance) — never share a `QueryClient` across
 * requests on the server.
 */
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";

/**
 * Per-app default options. Tuned conservatively for v1:
 *   - `staleTime: 30s` — read-heavy detail pages should not refetch on
 *     every focus; 30s is short enough that edits-elsewhere stay
 *     reasonably fresh, long enough to deduplicate burst navigation.
 *   - `refetchOnWindowFocus: false` — focus refetches surprise users in
 *     a calm, health-context UI; reintroduce per-query if needed.
 *   - `retry: 1` — single retry covers transient blips; further retries
 *     are the caller's choice via `useQuery({ retry })`.
 */
function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  });
}

interface QueryProviderProps {
  children: ReactNode;
}

export default function QueryProvider({ children }: QueryProviderProps) {
  const [client] = useState(createQueryClient);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
