"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { HERO_OPTIONS } from "@/lib/data";
import { saveProfile, useStudentProfile } from "@/lib/storage";
import type { HeroOption } from "@/types";

export default function OnboardingPage() {
  const router = useRouter();
  const existingProfile = useStudentProfile();

  const [nama, setNama] = useState("");
  const [selectedHero, setSelectedHero] = useState<HeroOption>(HERO_OPTIONS[0]);
  const [error, setError] = useState("");

  const displayName = nama || existingProfile?.nama || "";
  const activeHero =
    nama === "" && existingProfile?.hero ? existingProfile.hero : selectedHero;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = displayName.trim();
    if (!trimmed) {
      setError("Yuk isi namamu dulu sebelum mulai!");
      return;
    }

    saveProfile(trimmed, activeHero);
    router.push("/menu");
  }

  return (
    <div className="flex-1 flex flex-col justify-center gap-5 py-2">
      <section className="nb-card bg-[#2563EB] text-white p-5 animate-nb-enter">
        <div className="inline-block bg-[#FACC15] text-[#111827] border-2 border-[#111827] shadow-[2px_2px_0_#111827] rounded-lg px-2.5 py-1 text-xs font-bold mb-3">
          Matematika SMP Kelas 7
        </div>
        <h1 className="font-display text-2xl font-bold leading-tight mb-2 text-white">
          Halo! Siap Menjelajah Dunia Lingkaran?
        </h1>
        <p className="text-sm text-white/95 leading-relaxed">
          Masukkan namamu dan pilih hero pendamping belajar. Semua progresmu
          tersimpan selama sesi belajar ini.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="nb-card bg-white text-[#111827] p-5 space-y-5 animate-nb-enter-delay"
      >
        <div>
          <label
            htmlFor="student-name"
            className="block font-display font-bold text-sm text-[#111827] mb-2"
          >
            Nama Panggilanmu
          </label>
          <input
            id="student-name"
            type="text"
            value={displayName}
            onChange={(e) => {
              setNama(e.target.value);
              if (error) setError("");
            }}
            placeholder="Contoh: Budi atau Siti"
            maxLength={30}
            className="nb-input w-full px-4 py-3 text-base font-semibold text-[#111827] placeholder:text-[#111827]/40"
          />
          {error && (
            <p className="mt-2 text-xs font-bold text-red-600">{error}</p>
          )}
        </div>

        <div>
          <span className="block font-display font-bold text-sm text-[#111827] mb-2.5">
            Pilih Hero Belajarmu
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {HERO_OPTIONS.map((hero) => {
              const isSelected = activeHero.id === hero.id;
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => setSelectedHero(hero)}
                  aria-pressed={isSelected}
                  className={`nb-btn flex flex-col items-center justify-center py-3 px-2 gap-1 transition-colors ${
                    isSelected
                      ? "bg-[#FACC15] text-[#111827]"
                      : "bg-[#FFFDF7] text-[#111827] hover:bg-[#FEF9C3]"
                  }`}
                >
                  <span className="text-3xl leading-none">{hero.emoji}</span>
                  <span className="text-xs font-bold">{hero.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="nb-btn w-full bg-[#2563EB] text-white py-3.5 px-5 text-base flex items-center justify-center gap-2"
        >
          <span>Mulai Belajar</span>
          <span>→</span>
        </button>
      </form>
    </div>
  );
}
