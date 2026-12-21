"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Menu,
  Package,
  RotateCcw,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";

const items = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "Parcels", href: "/parcels", icon: Package },
  { name: "Evidence", href: "/evidence", icon: ShieldCheck },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-lg border border-[#E5E7EB] bg-white p-2 text-[#202329] md:hidden"
        aria-label="Open navigation"
        aria-expanded={open}
        aria-controls="navigation"
      >
        <Menu size={20} />
      </button>

      {open && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        id="navigation"
        onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}
        className={`fixed bottom-0 left-0 top-[70px] z-50 flex w-[250px] flex-col border-r border-[#262A33] bg-[#17191D] text-white md:visible md:sticky md:z-20 md:h-[calc(100vh-70px)] md:translate-x-0 ${
          open ? "translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-[70px] items-center justify-between px-5 md:hidden">
          <Logo compact />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>
        <div className="px-5 pb-2 pt-6 text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
          Navigation Menu
        </div>
        <nav className="space-y-1 px-3">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                aria-current={active ? "page" : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#DC161F] text-white"
                    : "text-[#D1D5DB] hover:bg-[#232730] hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
          <div className="mt-5 border-t border-[#262A33] pt-5">
            {[{ name: "Returns", icon: RotateCcw }, { name: "Disputes", icon: Scale }].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-[#9CA3AF]"
              >
                <span className="flex items-center gap-3">
                  <item.icon size={18} />
                  {item.name}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider">Planned</span>
              </div>
            ))}
          </div>
        </nav>

        <div className="mt-auto border-t border-[#262A33] p-3">
          <div className="flex items-center justify-between rounded-md border border-[#2D323E] bg-[#1C1F26] px-3 py-2 text-[11px] text-[#9CA3AF]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#16805D]" />
              Evidence Node
            </span>
            <span>v1.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}
