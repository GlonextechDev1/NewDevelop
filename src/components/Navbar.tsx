"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import logo from "@/assets/logo.svg";
import EnvironmentBadge from "@/components/EnvironmentBadge";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/config/routes";

const NAV_LINKS = ["Solutions", "Clinical Tools", "About", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="border-border bg-card/92 sticky top-0 z-50 border-b shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-[1200px] items-center justify-between gap-8 px-6">
        <div className="flex shrink-0 items-center gap-2.5">
          <Image src={logo} alt="P-P NEXUS" width={32} height={32} priority />
          <span className="text-secondary text-[17px] font-extrabold tracking-wider transition-opacity hover:opacity-80">
            P-P NEXUS
          </span>
          <EnvironmentBadge />
        </div>

        <ul className="hidden flex-1 items-center justify-center gap-2 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button className="text-foreground-secondary hover:bg-teal-pale hover:text-secondary rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors">
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <Link
            href={ROUTES.login}
            className="text-foreground-secondary hover:text-secondary text-sm font-medium transition-colors"
          >
            Login
          </Link>
          <Button asChild size="sm">
            <Link href={ROUTES.register}>Get Started</Link>
          </Button>
        </div>

        <button
          className="flex md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-border bg-card absolute top-17 right-0 left-0 flex flex-col gap-1 border-b px-6 py-4 shadow-md md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <button className="text-foreground-secondary hover:bg-teal-pale hover:text-secondary w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors">
                  {link}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
