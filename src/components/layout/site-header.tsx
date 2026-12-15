"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: LucideIcon;
};

const links: NavItem[] = [
  { label: "home", href: "/" },
  { label: "experience", href: "/#experience" },
  { label: "projects", href: "/#projects" },
  {
    label: "resume",
    href: "/resume.pdf",
    external: true,
    icon: ArrowUpRight,
  },
];

/** Former `.nav-link` CSS, as utilities. Active state comes from data-active. */
const navLinkClass =
  "inline-flex items-center gap-1.5 rounded-lg px-[9px] py-[5px] text-sm leading-[1.65] whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:bg-hover hover:text-foreground data-[active=true]:text-foreground";

function NavItemLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  const content = (
    <>
      {item.label}
      {Icon ? <Icon className="size-3.5 opacity-70" aria-hidden /> : null}
    </>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-current={active ? "page" : undefined}
        data-active={active || undefined}
        onClick={onNavigate}
        className={navLinkClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      data-active={active || undefined}
      onClick={onNavigate}
      className={navLinkClass}
    >
      {content}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
    };
  }, []);

  // Next soft navigation uses pushState, which fires neither hashchange
  // nor popstate, so update the active hash on click as well.
  const activate = (item: NavItem) => {
    if (item.external) return;
    setHash(item.href.startsWith("/#") ? item.href.slice(1) : "");
  };

  const isActive = (item: NavItem) =>
    item.href.startsWith("/#")
      ? pathname === "/" && hash === item.href.slice(1)
      : item.href === pathname;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-dashed border-border bg-background">
      <div className="relative mx-auto flex h-full w-full max-w-200 items-center justify-between border-x border-dashed border-border pr-6 pl-8 max-md:pr-4 max-md:pl-5">
        <Link
          href="/"
          aria-label="mark louie alvarez · home"
          className="shrink-0 font-serif text-[24px] leading-none tracking-[-0.01em] italic"
        >
          m.
        </Link>

        <nav aria-label="site" className="hidden items-center gap-0.5 md:flex">
          {links.map((item) => (
            <NavItemLink
              key={item.href}
              item={item}
              active={isActive(item)}
              onNavigate={() => activate(item)}
            />
          ))}

          <span aria-hidden className="mx-1.5 h-4 w-px bg-line-2" />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "close menu" : "open menu"}
            aria-expanded={open}
            className="grid size-8 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-hover hover:text-foreground"
          >
            {open ? (
              <X className="size-[17px]" strokeWidth={1.8} />
            ) : (
              <Menu className="size-[17px]" strokeWidth={1.8} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.button
              key="menu-backdrop"
              type="button"
              aria-label="close menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-x-0 top-14 bottom-0 z-40 cursor-default md:hidden"
            />
          ) : null}
          {open ? (
            <motion.nav
              key="menu-panel"
              aria-label="site"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 36, mass: 0.7 }
              }
              style={{ transformOrigin: "top right" }}
              className="absolute top-[calc(100%+8px)] right-4 z-50 flex w-52 flex-col gap-0.5 rounded-[10px] border border-line-2 bg-popover p-1.5 shadow-xl md:hidden"
            >
              {links.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: reduceMotion ? 0 : 0.18,
                      delay: reduceMotion ? 0 : 0.04 + index * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                >
                  <NavItemLink
                    item={item}
                    active={isActive(item)}
                    onNavigate={() => {
                      setOpen(false);
                      activate(item);
                    }}
                  />
                </motion.div>
              ))}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
