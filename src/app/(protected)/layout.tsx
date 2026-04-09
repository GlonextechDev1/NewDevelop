import Link from "next/link";
import type { ReactNode } from "react";

import { NAVIGATION } from "@/config/navigation";
import { ROUTES } from "@/config/routes";

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 border-r border-border bg-bg-white p-4 md:block">
        <Link
          href={ROUTES.dashboard}
          className="mb-6 block text-sm font-extrabold tracking-wider text-teal-dark"
        >
          P-P NEXUS
        </Link>

        <nav className="flex flex-col gap-5">
          {NAVIGATION.map((group) => (
            <div key={group.label}>
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-widest text-text-gray">
                {group.label}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items
                  .filter((item) => !item.hidden)
                  .map(({ label, href, icon: Icon, badge }) => (
                    <Link
                      key={href}
                      href={href}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-text-mid transition-colors hover:bg-teal-pale hover:text-teal-dark"
                    >
                      <Icon size={16} className="shrink-0 opacity-70" />
                      <span className="flex-1">{label}</span>
                      {badge && (
                        <span className="rounded-full bg-teal-pale px-1.5 py-0.5 text-[10px] font-bold text-teal-dark">
                          {badge}
                        </span>
                      )}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center border-b border-border bg-bg-white px-4 sm:px-6">
          <Link
            href={ROUTES.dashboard}
            className="text-sm font-semibold text-text-dark md:hidden"
          >
            P-P NEXUS
          </Link>
        </header>
        <main className="flex-1 overflow-y-auto bg-bg-page p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
