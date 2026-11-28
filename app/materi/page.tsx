"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BackToMenu from "@/components/BackToMenu";
import ProfileGuard from "@/components/ProfileGuard";
import { lingkaranData } from "@/lib/data";
import { getReadProgress, markChapterRead } from "@/lib/storage";

const RUMUS_LABELS: Record<string, string> = {
  keliling_r: "Keliling (diketahui r)",
  keliling_d: "Keliling (diketahui d)",
  luas: "Luas Lingkaran",
  panjang_busur: "Panjang Busur",
  luas_juring: "Luas Juring",
  keliling_juring: "Keliling Juring",
  keliling_baru: "Keliling Baru",
  luas_baru: "Luas Baru",
};

export default function MateriPage() {
  const materiList = lingkaranData.materi;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentBab = materiList[activeIndex];

  useEffect(() => {
    if (currentBab) {
      markChapterRead(currentBab.id);
    }
  }, [currentBab]);

  return (
    <ProfileGuard>
      {(profile) => {
        const progress = getReadProgress(profile);
        const isLastBab = activeIndex === materiList.length - 1;

        return (
          <div className="space-y-4 pb-6">
            <BackToMenu className="mb-2" />

            {/* Progress Bar Baca Materi */}
            <section className="nb-card bg-[#2563EB] text-white p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h1 className="font-display font-bold text-base">
                  Materi Lingkaran
                </h1>
                <span className="nb-pill bg-[#FACC15] text-[#111827] px-2.5 py-0.5 text-xs font-bold">
                  {progress.percentage}%
                </span>
              </div>
              <div className="w-full h-3.5 bg-white border-2 border-[#111827] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FACC15] transition-all duration-300"
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs font-semibold text-white/95">
                {progress.count} dari {progress.total} materi sudah dibaca
              </p>
            </section>

            {/* Tab Bab 1 s/d Bab 4 */}
            <div
              role="tablist"
              aria-label="Pilih Bab Materi"
              className="grid grid-cols-4 gap-2"
            >
              {materiList.map((bab, idx) => {
                const isActive = idx === activeIndex;
                const isRead = profile.readChapters.includes(bab.id);
                return (
                  <button
                    key={bab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`nb-btn py-2.5 px-1.5 text-xs flex flex-col items-center justify-center gap-0.5 ${
                      isActive
                        ? "bg-[#FACC15] text-[#111827]"
                        : "bg-white text-[#111827]"
                    }`}
                  >
                    <span>Bab {idx + 1}</span>
                    <span className="text-[10px] font-semibold opacity-80">
                      {isRead ? "✓ Dibaca" : "Belum"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Konten Bab Aktif */}
            {currentBab && (
              <article className="nb-card bg-white p-4 space-y-4">
                <div>
                  <span className="inline-block bg-[#DBEAFE] text-[#111827] border-2 border-[#111827] rounded-md px-2 py-0.5 text-[11px] font-bold mb-2">
                    Bab {activeIndex + 1} dari {materiList.length}
                  </span>
                  <h2 className="font-display font-bold text-lg text-[#111827] leading-snug">
                    {currentBab.judul}
                  </h2>
                  <p className="mt-2 text-sm text-[#111827]/85 leading-relaxed">
                    {currentBab.ringkasan}
                  </p>
                </div>

                {/* Unsur-Unsur Lingkaran */}
                {currentBab.unsur && currentBab.unsur.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="font-display font-bold text-sm text-[#111827]">
                      Unsur-Unsur Lingkaran:
                    </h3>
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentBab.unsur.map((item) => (
                        <div
                          key={item.nama}
                          className="nb-card-sm bg-[#FFFDF7] p-3"
                        >
                          <div className="font-display font-bold text-sm text-[#2563EB]">
                            {item.nama}
                          </div>
                          <p className="text-xs text-[#111827]/85 mt-1 leading-relaxed">
                            {item.deskripsi}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Kotak Rumus */}
                {currentBab.rumus && (
                  <div className="nb-card-sm bg-[#FEF08A] p-3.5 space-y-2">
                    <h3 className="font-display font-bold text-sm text-[#111827] flex items-center gap-1.5">
                      <span>📐</span>
                      <span>Rumus Penting</span>
                    </h3>
                    <div className="space-y-2">
                      {Object.entries(currentBab.rumus).map(([key, formula]) => (
                        <div
                          key={key}
                          className="bg-white border-2 border-[#111827] rounded-lg px-3 py-2"
                        >
                          <div className="text-[11px] font-bold text-[#111827]/70 uppercase">
                            {RUMUS_LABELS[key] ?? key.replaceAll("_", " ")}
                          </div>
                          <div className="font-display font-bold text-sm text-[#2563EB]">
                            {formula}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Contoh Soal */}
                {currentBab.contoh_soal && currentBab.contoh_soal.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="font-display font-bold text-sm text-[#111827] flex items-center gap-1.5">
                      <span>✏️</span>
                      <span>Contoh Soal & Langkahnya</span>
                    </h3>
                    <div className="space-y-3">
                      {currentBab.contoh_soal.map((contoh, idx) => {
                        const steps =
                          contoh.penyelesaian ?? contoh.langkah ?? [];
                        return (
                          <div
                            key={idx}
                            className="nb-card-sm bg-[#EFF6FF] p-3.5 space-y-2"
                          >
                            {contoh.judul && (
                              <div className="font-display font-bold text-xs text-[#2563EB] uppercase">
                                {contoh.judul}
                              </div>
                            )}
                            <div className="text-xs font-bold text-[#111827]">
                              Diketahui: {contoh.diketahui}
                            </div>
                            <ul className="space-y-1 text-xs text-[#111827]/90 list-disc pl-4">
                              {steps.map((step, stepIdx) => (
                                <li key={stepIdx} className="leading-relaxed">
                                  {step}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Navigasi Antar Bab */}
                <div className="pt-2 border-t-2 border-[#111827]/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    className="nb-btn bg-white text-[#111827] px-3.5 py-2 text-xs"
                  >
                    ← Bab Sebelumnya
                  </button>

                  {!isLastBab && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((i) =>
                          Math.min(materiList.length - 1, i + 1)
                        )
                      }
                      className="nb-btn bg-[#2563EB] text-white px-3.5 py-2 text-xs"
                    >
                      Bab Berikutnya →
                    </button>
                  )}
                </div>

                {/* CTA Bab Terakhir */}
                {isLastBab && (
                  <div className="nb-card-sm bg-[#DCFCE7] p-4 space-y-3">
                    <div className="font-display font-bold text-sm text-[#111827]">
                      🎉 Mantap! Semua Bab Sudah Terbuka!
                    </div>
                    <p className="text-xs text-[#111827]/80">
                      Yuk uji pemahamanmu dengan latihan atau kuis sekarang:
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      <Link
                        href="/kuis"
                        className="nb-btn bg-[#2563EB] text-white py-2.5 px-4 text-sm text-center"
                      >
                        🎯 Lanjut ke Kuis & HOTS
                      </Link>
                      <Link
                        href="/flip-cards"
                        className="nb-btn bg-[#FACC15] text-[#111827] py-2.5 px-4 text-sm text-center"
                      >
                        🃏 Latihan Flip Card
                      </Link>
                      <Link
                        href="/menu"
                        className="nb-btn bg-white text-[#111827] py-2.5 px-4 text-sm text-center"
                      >
                        🏠 Kembali ke Menu Utama
                      </Link>
                    </div>
                  </div>
                )}
              </article>
            )}
          </div>
        );
      }}
    </ProfileGuard>
  );
}
