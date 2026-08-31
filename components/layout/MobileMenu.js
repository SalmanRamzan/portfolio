"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { site } from "../../data/site";
import { useMobileNav } from "../../lib/store";
import { Button } from "../ui/button";
import { ThemeToggle } from "../ui/theme-toggle";

export default function MobileMenu() {
  const { open, close } = useMobileNav();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-background/95 backdrop-blur-sm"
            onClick={close}
          />
          <motion.nav
            className="absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col gap-1 border-l border-border bg-slate-100 p-6 shadow-elevated dark:bg-slate-900"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.3 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-h3">{site.name}</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 ease-smooth hover:bg-muted active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {site.nav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 + i * 0.05, duration: 0.25, ease: "easeOut" }}
              >
                <Link
                  href={item.href}
                  onClick={close}
                  className="block rounded-xl px-4 py-3 text-body-lg font-medium text-foreground transition-colors duration-200 hover:bg-muted"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <div className="mt-auto flex items-center justify-between border-t border-border pt-6">
              <ThemeToggle />
              <Button asChild variant="accent" size="sm">
                <Link href="/contact" onClick={close}>
                  Get in touch
                </Link>
              </Button>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
