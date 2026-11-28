"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ProfileGuard from "@/components/ProfileGuard";
import { clearProfile, getReadProgress } from "@/lib/storage";

const MENU_ITEMS = [
  {
    href: "/materi",
    title: "Materi Lingkaran",
    desc: "Pelajari unsur, rumus keliling & luas, busur, juring, dan skala.",
    icon: "📘",
    badge: "4 Bab",
    accent: "bg-[#DBEAFE]",
  },
  {
    href: "/kalkulator",
    title: "Kalkulator Lingkaran",
    desc: "Hitung r, d, K, L, busur & juring lengkap dengan langkahnya.",
    icon: "🧮",
    badge: "Alat Bantu",
    accent: "bg-[#FEF08A]",
  },
  {
    href: "/flip-cards",
    title: "Latihan Flip Card",
    desc: "Kartu 3D interaktif untuk melatih kecepatan hitungmu.",
    icon: "🃏",
    badge: "5 Kartu",
    accent: "bg-[#DCFCE7]",
  },
  {
    href: "/kuis",
    title: "Kuis & Latihan Soal HOTS",
    desc: "Uji pemahaman lewat kuis singkat dan 5 studi kasus nyata.",
    icon: "🎯",
    badge: "Tanpa Timer",
    accent: "bg-[#FCE7F3]",
  },
];

export default function MenuPage() {
  const router = useRouter();

  function handleChangeProfile() {
    clearProfile();
    router.push("/");
  }

  return (
    <ProfileGuard>
      {(profile) => {
        const progress = getReadProgress(profile);

        return (
          <div className="space-y-5">
            {/* Sapaan Personal */}
            <section className="nb-card bg-white p-4 space-y-3 animate-nb-enter">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#FACC15] border-[3px] border-[#111827] shadow-[2px_2px_0_#111827] flex items-center justify-center text-2xl animate-nb-float">
                    {profile.hero.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#2563EB] uppercase tracking-wide">
                      Selamat Datang!
                    </p>
                    <h1 className="font-display text-xl font-bold text-[#111827] truncate">
                      Hai, {profile.nama}!
                    </h1>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleChangeProfile}
                  className="nb-btn bg-[#FFFDF7] text-[#111827] px-3 py-1.5 text-xs shrink-0"
                >
                  Ganti Profil
                </button>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#111827]/85 leading-relaxed bg-[#FFFDF7] border-2 border-[#111827] rounded-xl px-3.5 py-2.5">
                Siap mempelajari materi{" "}
                <span className="font-bold text-[#2563EB]">
                  Lingkaran Kelas 7
                </span>{" "}
                bareng <span className="font-bold">{profile.hero.name}</span>{" "}
                hari ini? Yuk mulai dari baca materi, coba kalkulator, sampai
                tantang dirimu di kuis HOTS!
              </p>
            </section>

            {/* Progress Bar Materi */}
            <section
              className="nb-card bg-[#2563EB] text-white p-4 animate-nb-enter"
              style={{ animationDelay: "80ms" }}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-display font-bold text-sm">
                  Progres Baca Materi
                </span>
                <span className="nb-pill bg-[#FACC15] text-[#111827] px-2.5 py-0.5 text-xs font-bold">
                  {progress.percentage}%
                </span>
              </div>

              <div className="w-full h-4 bg-white border-[2.5px] border-[#111827] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FACC15] transition-all duration-300"
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>

              <p className="mt-2 text-xs font-semibold text-white/95">
                {progress.count} dari {progress.total} materi sudah dibaca
              </p>
            </section>

            {/* 4 Card Menu Besar */}
            <section className="space-y-3">
              <h2 className="font-display font-bold text-base text-[#111827]">
                Pilih Aktivitas Belajar
              </h2>

              <div className="grid grid-cols-1 gap-3.5">
                {MENU_ITEMS.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{ animationDelay: `${140 + idx * 70}ms` }}
                    className="group nb-btn bg-white p-4 flex items-center gap-3.5 text-left animate-nb-enter"
                  >
                    <div
                      className={`w-13 h-13 shrink-0 rounded-xl ${item.accent} border-[3px] border-[#111827] shadow-[2px_2px_0_#111827] flex items-center justify-center text-2xl transition-transform duration-150 group-hover:scale-105`}
                    >
                      {item.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <h3 className="font-display font-bold text-base text-[#111827]">
                          {item.title}
                        </h3>
                        <span className="bg-[#FACC15] text-[#111827] border-2 border-[#111827] rounded-md px-1.5 py-0.5 text-[10px] font-bold leading-none">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#111827]/75 leading-snug">
                        {item.desc}
                      </p>
                    </div>

                    <span className="font-display font-bold text-lg text-[#2563EB] shrink-0 transition-transform duration-150 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        );
      }}
    </ProfileGuard>
  );
}
