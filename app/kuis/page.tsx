"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import BackToMenu from "@/components/BackToMenu";
import { useLeaveGuard } from "@/components/LeaveGuardContext";
import ProfileGuard from "@/components/ProfileGuard";
import { lingkaranData, studiKasusList } from "@/lib/data";
import type {
  PertanyaanStudiKasus,
  StudiKasusData,
  TipePertanyaanStudiKasus,
} from "@/types";

interface NormalizedQuestion {
  no: number;
  tipe: TipePertanyaanStudiKasus;
  soal: string;
  pilihan: string[];
  jawaban: string[];
  pembahasan: string;
}

interface ActiveQuiz {
  title: string;
  subtitle: string;
  cerita?: string;
  dataDiketahui?: Record<string, string | number>;
  questions: NormalizedQuestion[];
}

function buildQuickQuiz(): ActiveQuiz {
  return {
    title: "Kuis Singkat Lingkaran",
    subtitle: "3 Soal Pemahaman Dasar",
    questions: lingkaranData.kuis_singkat.map((item, idx) => ({
      no: idx + 1,
      tipe: "pilihan_ganda",
      soal: item.pertanyaan,
      pilihan: item.pilihan,
      jawaban: [item.jawaban_benar],
      pembahasan: item.pembahasan,
    })),
  };
}

function buildStudiKasusQuiz(sk: StudiKasusData): ActiveQuiz {
  return {
    title: sk.judul,
    subtitle: sk.topik,
    cerita: sk.cerita,
    dataDiketahui: sk.data_diketahui,
    questions: sk.pertanyaan.map((q: PertanyaanStudiKasus) => ({
      no: q.no,
      tipe: q.tipe,
      soal: q.soal,
      pilihan: q.pilihan,
      jawaban: q.jawaban,
      pembahasan: q.pembahasan,
    })),
  };
}

function isAnswerMatch(selected: string[], correct: string[]): boolean {
  if (selected.length !== correct.length) return false;
  const sortedSel = [...selected].sort();
  const sortedCor = [...correct].sort();
  return sortedSel.every((val, i) => val === sortedCor[i]);
}

export default function KuisPage() {
  const router = useRouter();
  const { setQuizActive, requestLeave } = useLeaveGuard();
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuiz | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [storyOpen, setStoryOpen] = useState(true);

  const isQuizInProgress = Boolean(activeQuiz && !finished);

  useEffect(() => {
    setQuizActive(isQuizInProgress);

    if (!isQuizInProgress) return;

    window.history.pushState({ quizGuard: true }, "");

    function handlePopState() {
      window.history.pushState({ quizGuard: true }, "");
      requestLeave(() => {
        setQuizActive(false);
        router.push("/menu");
      });
    }

    function handleBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = "";
    }

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isQuizInProgress, requestLeave, router, setQuizActive]);

  useEffect(() => {
    return () => setQuizActive(false);
  }, [setQuizActive]);

  function startQuiz(quiz: ActiveQuiz) {
    setQuizActive(true);
    setActiveQuiz(quiz);
    setQIndex(0);
    setSelectedOptions([]);
    setSubmitted(false);
    setIsCorrect(false);
    setScore(0);
    setFinished(false);
    setStoryOpen(true);
  }

  function handleSingleChoice(option: string) {
    if (submitted || !activeQuiz) return;
    const currentQ = activeQuiz.questions[qIndex];
    const nextSelected = [option];
    const correct = isAnswerMatch(nextSelected, currentQ.jawaban);
    setSelectedOptions(nextSelected);
    setIsCorrect(correct);
    setSubmitted(true);
    if (correct) setScore((prev) => prev + 1);
  }

  function handleToggleMulti(option: string) {
    if (submitted) return;
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  }

  function handleSubmitMulti() {
    if (submitted || !activeQuiz || selectedOptions.length === 0) return;
    const currentQ = activeQuiz.questions[qIndex];
    const correct = isAnswerMatch(selectedOptions, currentQ.jawaban);
    setIsCorrect(correct);
    setSubmitted(true);
    if (correct) setScore((prev) => prev + 1);
  }

  function handleNextQuestion() {
    if (!activeQuiz) return;
    if (qIndex + 1 >= activeQuiz.questions.length) {
      setQuizActive(false);
      setFinished(true);
      return;
    }
    setQIndex((prev) => prev + 1);
    setSelectedOptions([]);
    setSubmitted(false);
    setIsCorrect(false);
  }

  return (
    <ProfileGuard>
      {() => (
        <div className="space-y-4 pb-6">
          <BackToMenu className="mb-2" />

          {/* Lobby Pemilihan Paket */}
          {!activeQuiz && (
            <div className="space-y-4">
              <section className="nb-card bg-[#FACC15] p-4">
                <h1 className="font-display font-bold text-xl text-[#111827]">
                  🎯 Kuis & Studi Kasus HOTS
                </h1>
                <p className="text-xs font-semibold text-[#111827]/80 mt-1">
                  Santai tanpa timer! Pilih kuis singkat atau tantangan studi
                  kasus nyata.
                </p>
              </section>

              {/* Kuis Singkat */}
              <div className="space-y-2">
                <h2 className="font-display font-bold text-sm text-[#111827]">
                  Kuis Singkat
                </h2>
                <button
                  type="button"
                  onClick={() => startQuiz(buildQuickQuiz())}
                  className="nb-btn w-full bg-[#2563EB] text-white p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display font-bold text-base">
                      ⚡ Kuis Singkat Lingkaran
                    </div>
                    <div className="text-xs text-white/90 mt-0.5">
                      {lingkaranData.kuis_singkat.length} soal pemahaman cepat
                    </div>
                  </div>
                  <span className="text-lg font-bold">→</span>
                </button>
              </div>

              {/* 5 Paket Studi Kasus */}
              <div className="space-y-2.5">
                <h2 className="font-display font-bold text-sm text-[#111827]">
                  Studi Kasus HOTS (5 Paket)
                </h2>
                {studiKasusList.map((sk, idx) => (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => startQuiz(buildStudiKasusQuiz(sk))}
                    className="nb-btn w-full bg-white text-[#111827] p-4 text-left flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="inline-block bg-[#DBEAFE] border-2 border-[#111827] rounded px-2 py-0.5 text-[10px] font-bold mb-1">
                        Paket {idx + 1} • {sk.pertanyaan.length} Soal
                      </div>
                      <div className="font-display font-bold text-sm text-[#111827]">
                        {sk.judul}
                      </div>
                      <div className="text-xs text-[#111827]/75 mt-0.5">
                        Topik: {sk.topik}
                      </div>
                    </div>
                    <span className="font-bold text-lg text-[#2563EB] shrink-0">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Layar Skor Akhir */}
          {activeQuiz && finished && (
            <section className="nb-card bg-white p-6 text-center space-y-4">
              <div className="text-5xl">🎉</div>
              <h1 className="font-display font-bold text-xl text-[#111827]">
                {activeQuiz.title} Selesai!
              </h1>
              <div className="nb-card-sm bg-[#FACC15] p-4">
                <div className="text-xs font-bold uppercase text-[#111827]/75">
                  Skor Akhir Kamu
                </div>
                <div className="font-display font-bold text-3xl text-[#111827] mt-1">
                  {score} / {activeQuiz.questions.length}
                </div>
              </div>
              <p className="text-sm text-[#111827]/80">
                Nilai:{" "}
                <span className="font-bold text-[#2563EB]">
                  {Math.round((score / activeQuiz.questions.length) * 100)}
                </span>
              </p>
              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => startQuiz(activeQuiz)}
                  className="nb-btn bg-[#2563EB] text-white py-3 text-sm"
                >
                  🔄 Ulangi Paket Ini
                </button>
                <button
                  type="button"
                  onClick={() => setActiveQuiz(null)}
                  className="nb-btn bg-[#FACC15] text-[#111827] py-3 text-sm"
                >
                  📋 Pilih Paket Lain
                </button>
                <Link
                  href="/menu"
                  className="nb-btn bg-white text-[#111827] py-3 text-sm"
                >
                  🏠 Kembali ke Menu Utama
                </Link>
              </div>
            </section>
          )}

          {/* Layar Soal Aktif (1 Soal per Layar) */}
          {activeQuiz && !finished && (
            <div className="space-y-4">
              {/* Header Kuis */}
              <section className="nb-card bg-[#2563EB] text-white p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-white/80 truncate">
                    {activeQuiz.title}
                  </div>
                  <div className="font-display font-bold text-base">
                    Soal {qIndex + 1} dari {activeQuiz.questions.length}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    requestLeave(() => {
                      setQuizActive(false);
                      setActiveQuiz(null);
                    })
                  }
                  className="nb-btn bg-white text-[#111827] px-3 py-1.5 text-xs shrink-0"
                >
                  Ganti Paket
                </button>
              </section>

              {/* Kotak Cerita Studi Kasus (Buka-Tutup) */}
              {activeQuiz.cerita && (
                <section className="nb-card bg-[#FEF08A] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setStoryOpen((prev) => !prev)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left font-display font-bold text-sm text-[#111827] cursor-pointer"
                  >
                    <span>📖 Cerita Kasus</span>
                    <span className="text-xs">
                      {storyOpen ? "▲ Tutup" : "▼ Buka"}
                    </span>
                  </button>
                  {storyOpen && (
                    <div className="px-4 pb-4 space-y-2.5 border-t-2 border-[#111827]/20 pt-3">
                      <p className="text-xs sm:text-sm text-[#111827] leading-relaxed">
                        {activeQuiz.cerita}
                      </p>
                      {activeQuiz.dataDiketahui && (
                        <div className="bg-white border-2 border-[#111827] rounded-lg p-2.5 text-xs">
                          <div className="font-bold text-[#2563EB] mb-1">
                            Data Diketahui:
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1">
                            {Object.entries(activeQuiz.dataDiketahui).map(
                              ([k, v]) => (
                                <span key={k} className="font-semibold">
                                  {k.replaceAll("_", " ")}: {String(v)}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* Kartu Soal */}
              {(() => {
                const currentQ = activeQuiz.questions[qIndex];
                const isMulti = currentQ.tipe === "multi_jawaban";

                return (
                  <section className="nb-card bg-white p-4 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-[#DBEAFE] border-2 border-[#111827] rounded-md px-2 py-0.5 text-[11px] font-bold">
                        {currentQ.tipe === "pilihan_ganda"
                          ? "Pilihan Ganda"
                          : currentQ.tipe === "benar_salah"
                            ? "Benar / Salah"
                            : "Pilih Lebih dari Satu"}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-base text-[#111827] leading-snug">
                      {currentQ.soal}
                    </h2>

                    <div className="space-y-2.5">
                      {currentQ.pilihan.map((option) => {
                        const isSelected = selectedOptions.includes(option);
                        const isTrueAnswer = currentQ.jawaban.includes(option);

                        let btnClass = "bg-[#FFFDF7] text-[#111827]";
                        if (submitted) {
                          if (isTrueAnswer) {
                            btnClass = "bg-[#DCFCE7] text-[#111827]";
                          } else if (isSelected && !isTrueAnswer) {
                            btnClass = "bg-[#FEE2E2] text-[#111827]";
                          }
                        } else if (isSelected) {
                          btnClass = "bg-[#FACC15] text-[#111827]";
                        }

                        return (
                          <button
                            key={option}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              isMulti
                                ? handleToggleMulti(option)
                                : handleSingleChoice(option)
                            }
                            className={`nb-btn w-full p-3.5 text-left text-sm flex items-start gap-2.5 ${btnClass}`}
                          >
                            {isMulti && (
                              <span className="inline-flex items-center justify-center w-5 h-5 rounded border-2 border-[#111827] bg-white text-xs font-bold shrink-0 mt-0.5">
                                {isSelected ? "✓" : ""}
                              </span>
                            )}
                            <span className="flex-1 leading-snug">{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isMulti && !submitted && (
                      <button
                        type="button"
                        disabled={selectedOptions.length === 0}
                        onClick={handleSubmitMulti}
                        className="nb-btn w-full bg-[#2563EB] text-white py-3 text-sm"
                      >
                        🔒 Kunci Jawaban!
                      </button>
                    )}

                    {/* Feedback & Pembahasan */}
                    {submitted && (
                      <div
                        className={`nb-card-sm p-4 space-y-2.5 ${
                          isCorrect ? "bg-[#DCFCE7]" : "bg-[#FEE2E2]"
                        }`}
                      >
                        <div className="font-display font-bold text-sm text-[#111827]">
                          {isCorrect
                            ? "✅ Hebat! Jawabanmu Benar!"
                            : "❌ Belum Tepat!"}
                        </div>
                        <p className="text-xs text-[#111827]/90 leading-relaxed">
                          <span className="font-bold">Pembahasan: </span>
                          {currentQ.pembahasan}
                        </p>
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="nb-btn w-full bg-[#2563EB] text-white py-3 text-sm"
                        >
                          {qIndex + 1 >= activeQuiz.questions.length
                            ? "Lihat Skor Akhir →"
                            : "Soal Berikutnya →"}
                        </button>
                      </div>
                    )}
                  </section>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </ProfileGuard>
  );
}
