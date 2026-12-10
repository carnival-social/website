"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { NAV } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm text-ink-2 transition hover:text-ink"
            >
              {n.label}
            </Link>
          ))}
          <ButtonLink href="/#download" className="!px-5 !py-2 text-sm">
            Download
          </ButtonLink>
        </nav>
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-bg px-5 pb-5 pt-2 md:hidden"
        >
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={close}
              className="block border-b border-line/60 py-3.5 text-ink-2"
            >
              {n.label}
            </Link>
          ))}
          <ButtonLink href="/#download" onClick={close} className="mt-4 w-full">
            Download
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}
