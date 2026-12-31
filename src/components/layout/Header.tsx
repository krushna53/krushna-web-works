"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/nav";
import Button from "@/components/ui/Button";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { isRouteEnabled } from "@/lib/links";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration guard
  useEffect(() => setMounted(true), []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-line bg-white dark:bg-ink-950/90"
    >
      <div className="relative mx-auto flex h-[84px] w-full max-w-[1248px] items-center justify-between gap-4 px-6">
        <Logo variant={mounted && resolvedTheme === "dark" ? "dark" : "light"} />

        <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const className = `border-b-[3px] py-[30px] text-[15px] leading-[18px] font-semibold ${
              active
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-ink-900"
            }`;

            if (!isRouteEnabled(link.href)) {
              return (
                <span key={link.href} className={className}>
                  {link.label}
                </span>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`${className} transition-colors hover:text-primary-600`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {/* Sits in the page margin on wide screens so the row keeps its 1200px layout. */}
          <div className="min-[1380px]:absolute min-[1380px]:left-full">
            <ThemeToggle />
          </div>
          <Button href="/contact" size="md">
            Contact Us
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-ink-700 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line/70 bg-white lg:hidden dark:bg-ink-950"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                const enabled = isRouteEnabled(link.href);

                if (!enabled) {
                  return (
                    <span
                      key={link.href}
                      className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                        active ? "bg-primary-50 text-primary-600" : "text-ink-700"
                      }`}
                    >
                      {link.label}
                    </span>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      active
                        ? "bg-primary-50 text-primary-600"
                        : "text-ink-700 hover:bg-primary-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-2">
                <Button href="/contact" size="md" className="w-full justify-center">
                  Contact Us
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
