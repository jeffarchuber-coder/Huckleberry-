/**
 * Partner section shell: the main site shell plus a partner sub-navigation
 * and the partner desk chat on every partner page.
 */
import type { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { SiteShell } from "@/components/SiteShell";
import { PartnerChat } from "./PartnerChat";
import "@/partners.css";

const links = [
  { href: "/partners", label: "Overview" },
  { href: "/partners/medical-alerts", label: "Medical alerts" },
  { href: "/partners/home-modification", label: "Grab bars & bath" },
  { href: "/partners/aging-in-place-tech", label: "Aging-in-place tech" },
  { href: "/partners/networks", label: "For networks" },
  { href: "/partners/media-kit", label: "Media kit" },
];

export function PartnerShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return (
    <SiteShell>
      <div className="p-subnav">
        <div className="shell p-subnav-inner">
          <span className="p-subnav-label">Partner program</span>
          <nav aria-label="Partner navigation">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={location === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/partners/apply" className="p-subnav-cta">
            Apply to partner
          </Link>
        </div>
      </div>
      {children}
      <PartnerChat />
    </SiteShell>
  );
}
