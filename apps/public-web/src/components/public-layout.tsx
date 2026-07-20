"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/button";
import { PaqadLogo } from "@/components/logo";

const links = [
  ["How It Works", "/how-it-works"],
  ["Solutions", "/#solutions"],
  ["Apply for Paqad", "/apply"],
  ["Check Application Status", "/application-status"],
  ["Sign In", "/dashboard"],
];

export function PublicLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Paqad home">
            <PaqadLogo width={145} />
          </Link>
          <nav
            className="hidden items-center gap-5 lg:flex"
            aria-label="Main navigation"
          >
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-foreground hover:text-primary"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Button
            type="button"
            variant="ghost"
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        {open ? (
          <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">
            <aside className="ml-auto h-full w-[min(86vw,340px)] bg-white p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <PaqadLogo width={132} />
                <Button
                  type="button"
                  variant="ghost"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
              <nav className="mt-8 grid gap-3">
                {links.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </aside>
          </div>
        ) : null}
      </header>
      {children}
      <footer className="border-t border-border bg-[var(--deep-navy)] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
          <div>
            <PaqadLogo width={132} />
            <p className="mt-4 text-sm leading-6 text-white/70">
              Paqad helps organizations apply, configure and manage trusted
              attendance operations.
            </p>
          </div>
          <FooterGroup
            title="Product"
            links={["How it works", "Solutions", "Security", "Reports"]}
          />
          <FooterGroup
            title="Organization"
            links={["Apply", "Status", "Invitation", "Contact"]}
          />
          <FooterGroup
            title="Legal"
            links={["Privacy", "Terms", "Social placeholders"]}
          />
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-sm text-white/60">
          Copyright 2026 Paqad. Contact: hello@paqad.local
        </div>
      </footer>
    </div>
  );
}

function FooterGroup({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-white/70">
        {links.map((link) => (
          <li key={link}>{link}</li>
        ))}
      </ul>
    </div>
  );
}
