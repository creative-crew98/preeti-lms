"use client";

import { useState } from "react";
import { Menu, LogOut, X } from "lucide-react";
import { useAdminAuth } from "@/lib/admin-auth";
import Sidebar from "./Sidebar";

export default function Topbar({ title }: { title: string }) {
  const { user, logout } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-ink/10 bg-cream/90 px-5 py-4 backdrop-blur sm:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-md p-1.5 text-ink/70 hover:bg-ink/5 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-display text-xl text-ink sm:text-2xl">{title}</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-ink">{user?.email ?? "Admin"}</p>
            <p className="text-[0.7rem] uppercase tracking-wide text-ink-soft">
              Administrator
            </p>
          </div>
          <button
            onClick={() => logout()}
            className="flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-2 text-sm text-ink transition hover:border-ink/30 hover:bg-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0">
            <div className="relative h-full">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute right-3 top-6 text-cream/70 hover:text-cream"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
