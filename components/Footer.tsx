import Link from "next/link";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";

const links = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/support", label: "Support" },
  { href: "/delete-account", label: "Delete account" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-3">
            {SITE.tagline}. For adults aged 18 and over.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-3">Legal and help</h2>
          <ul className="mt-4 space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-ink-2 hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-3">Contact</h2>
          <a href={`mailto:${SITE.email}`} className="mt-4 block text-sm text-ink-2 hover:text-ink">
            {SITE.email}
          </a>
          <p className="mt-3 text-xs leading-relaxed text-ink-3">{SITE.grievance}</p>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-ink-3">
        © 2026 {SITE.company}. All rights reserved.
      </div>
    </footer>
  );
}
