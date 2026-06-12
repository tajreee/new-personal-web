"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/config/profile";
import { NavMenu } from "./NavMenu";
import { SocialLinks } from "./SocialLinks";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  // Lock scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      {/* Top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-base/85 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.name}
            className="size-8 rounded-full bg-elevated"
          />
          <span className="text-[14px] text-fg">{profile.name}</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
          className="flex size-9 items-center justify-center rounded-[8px] border border-line text-fg-secondary hover:bg-elevated"
        >
          <Menu className="size-5" />
        </button>
      </header>

      {/* Drawer */}
      {open ? (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col gap-5 border-l border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-fg-muted">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="flex size-9 items-center justify-center rounded-[8px] border border-line text-fg-secondary hover:bg-elevated"
              >
                <X className="size-5" />
              </button>
            </div>
            <NavMenu onNavigate={() => setOpen(false)} />
            <div className="mt-auto">
              <p className="mb-2 text-[11px] text-fg-muted">Terhubung</p>
              <SocialLinks />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
