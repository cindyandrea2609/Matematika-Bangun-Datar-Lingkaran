"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLeaveGuard } from "@/components/LeaveGuardContext";
import { useStudentProfile } from "@/lib/storage";

const QUICK_NAV_ITEMS = [
  { href: "/menu", label: "Menu Utama", icon: "🏠" },
  { href: "/materi", label: "Materi Lingkaran", icon: "📘" },
  { href: "/kalkulator", label: "Kalkulator", icon: "🧮" },
  { href: "/flip-cards", label: "Flip Card", icon: "🃏" },
  { href: "/kuis", label: "Kuis & HOTS", icon: "🎯" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { requestLeave } = useLeaveGuard();
  const profile = useStudentProfile();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  function navigateTo(href: string) {
    setMenuOpen(false);
    if (href === pathname) return;
    requestLeave(() => router.push(href));
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const activeProfile = profile ?? null;
  const showQuickMenu = pathname !== "/" && activeProfile !== null;

  return (
    <header className="sticky top-0 z-40 bg-[#FACC15] border-b-[3px] border-[#111827] px-4 py-3 sm:rounded-t-[13px]">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigateTo(activeProfile ? "/menu" : "/")}
          className="font-display font-bold text-lg tracking-tight text-[#111827] flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#2563EB] text-white border-2 border-[#111827] shadow-[2px_2px_0_#111827] text-sm">
            ◯
          </span>
          <span>Belajar Lingkaran</span>
        </button>

        <div className="flex items-center gap-2">
          {activeProfile && (
            <div
              className="nb-pill bg-white px-2.5 py-1 flex items-center gap-1.5 text-xs font-bold text-[#111827] max-w-[140px]"
              title={`${activeProfile.hero.name}: ${activeProfile.nama}`}
            >
              <span className="text-sm leading-none">
                {activeProfile.hero.emoji}
              </span>
              <span className="truncate">{activeProfile.nama}</span>
            </div>
          )}

          {showQuickMenu && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Menu navigasi cepat"
                aria-expanded={menuOpen}
                className="w-9 h-9 bg-white border-[2.5px] border-[#111827] shadow-[2px_2px_0_#111827] rounded-lg flex items-center justify-center font-bold text-lg text-[#111827] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
              >
                ⋮
              </button>

              {menuOpen && (
                <nav
                  aria-label="Navigasi Cepat"
                  className="absolute right-0 mt-2 w-52 bg-white border-[3px] border-[#111827] shadow-[4px_4px_0_#111827] rounded-xl overflow-hidden z-50"
                >
                  <div className="px-3 py-2 bg-[#FFFDF7] border-b-2 border-[#111827] text-[11px] font-bold uppercase tracking-wider text-[#111827]/70">
                    Navigasi Cepat
                  </div>
                  <ul className="py-1">
                    {QUICK_NAV_ITEMS.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <button
                            type="button"
                            onClick={() => navigateTo(item.href)}
                            className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                              isActive
                                ? "bg-[#2563EB] text-white"
                                : "text-[#111827] hover:bg-[#FEF08A]"
                            }`}
                          >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
