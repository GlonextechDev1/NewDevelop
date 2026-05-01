"use client";

import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useState } from "react";

import NavigationProgress from "@/components/ui/NavigationProgress";
import ProtectedFamilyNav from "@/components/ui/ProtectedFamilyNav";
import ProtectedSidebar from "@/components/ui/ProtectedSidebar";
import ProtectedTopNav from "@/components/ui/ProtectedTopNav";
import { ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";
import { OverlayProvider } from "@/providers/OverlayProvider";

interface ProtectedShellProps {
  children: ReactNode;
}

export default function ProtectedShell({ children }: ProtectedShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading } = useAuth();

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace(ROUTES.login);
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [drawerOpen]);

  if (isLoading) {
    return (
      <div
        className="flex h-screen items-center justify-center bg-background"
        aria-busy="true"
        aria-label="Loading"
      />
    );
  }

  if (!user) {
    return (
      <div
        className="flex h-screen items-center justify-center bg-background"
        aria-busy="true"
        aria-label="Redirecting to sign in"
      />
    );
  }

  return (
    <OverlayProvider>
      <div className="flex h-screen overflow-hidden">
        {/* ── Desktop sidebar ───────────────────────────────────────────── */}
        <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card p-md lg:flex">
          <ProtectedSidebar />
        </aside>

        {/* ── Mobile drawer overlay ─────────────────────────────────────── */}
        <div
          className={cn(
            "fixed inset-0 z-40 lg:hidden",
            drawerOpen ? "pointer-events-auto" : "pointer-events-none",
          )}
          aria-hidden={!drawerOpen}
        >
          <div
            className={cn(
              "absolute inset-0 bg-black/40 transition-opacity duration-300",
              drawerOpen ? "opacity-100" : "opacity-0",
            )}
            onClick={closeDrawer}
            onKeyDown={(e) => e.key === "Escape" && closeDrawer()}
            role="button"
            tabIndex={-1}
            aria-label="Close sidebar"
          />

          <aside
            className={cn(
              "absolute inset-y-0 left-0 flex w-72 flex-col bg-card p-md shadow-lg transition-transform duration-300 ease-in-out",
              drawerOpen ? "translate-x-0" : "-translate-x-full",
            )}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation sidebar"
          >
            <ProtectedSidebar onNavigate={closeDrawer} />
          </aside>
        </div>

        {/* ── Main column ───────────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-1 flex-col">
          <ProtectedTopNav onMenuClick={openDrawer} />
          <ProtectedFamilyNav />
          <main className="relative flex-1 overflow-y-auto bg-background p-md pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-lg sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <NavigationProgress />
            <div className="mx-auto w-full max-w-[87.5rem]">{children}</div>
          </main>
        </div>
      </div>
    </OverlayProvider>
  );
}
