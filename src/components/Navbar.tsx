"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Birthday", href: "/birthday" },
  { name: "Surprise", href: "/surprise" },
  { name: "Memories", href: "/memories" },
  { name: "Letters", href: "/letters" },
  { name: "Games", href: "/games" },
  { name: "Forever", href: "/forever" },
  { name: "Finale", href: "/finale" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 py-3 md:px-10 md:py-4">
      <nav className="glass-effect mx-auto flex max-w-7xl items-center justify-between rounded-full py-2 pl-5 pr-2 shadow-lg shadow-black/30">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-2"
        >
          <Heart
            size={19}
            className="animate-heartbeat fill-rose-luxe text-rose-luxe"
          />
          <span className="font-script text-2xl text-gold">
            Falling in Love
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-2.5 py-2.5 text-xs xl:px-4 tracking-wider transition-colors ${
                  active ? "text-plum" : "text-ivory/75 hover:text-gold"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-gold to-blush"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition active:scale-90 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.97 }}
            className="mx-auto mt-3 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto rounded-3xl border border-gold/25 bg-plum/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl lg:hidden"
          >
            {navItems.map((item, index) => {
              const active = pathname === item.href;

              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-between rounded-2xl px-5 font-serif text-xl transition active:scale-[0.98] ${
                      active
                        ? "bg-gradient-to-r from-gold to-blush text-plum"
                        : "text-ivory"
                    }`}
                  >
                    {item.name}
                    <Heart size={14} className={active ? "fill-plum" : "text-gold/50"} />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}