"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import BackToMenu from "@/components/BackToMenu";
import { useLeaveGuard } from "@/components/LeaveGuardContext";
import ProfileGuard from "@/components/ProfileGuard";
import { lingkaranData } from "@/lib/data";

function getFormulaHint(soal: string): string {
  const lower = soal.toLowerCase();
  if (lower.includes("keliling")) return "K = π × d  atau  K = 2 × π × r";
  if (lower.includes("panjang busur"))
    return "Panjang Busur = (sudut / 360°) × 2 × π × r";
  if (lower.includes("luas juring"))
    return "Luas Juring = (sudut / 360°) × π × r²";
  if (lower.includes("faktor") || lower.includes("kali lipat"))
    return "Luas Baru = k² × Luas Awal";
  return "L = π × r²  (dengan r = d ÷ 2)";
}

export default function FlipCardsPage() {
  const router = useRouter();
  const { setQuizActive, requestLeave } = useLeaveGuard();
  const cards = lingkaranData.flip_cards;
  const [index, setIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [scoredIds, setScoredIds] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const currentCard = cards[index];
  const isPracticeInProgress = !finished;

  useEffect(() => {
    setQuizActive(isPracticeInProgress);

    if (!isPracticeInProgress) return;

    window.history.pushState({ flipCardGuard: true }, "");

    function handlePopState() {
      window.history.pushState({ flipCardGuard: true }, "");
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
  }, [isPracticeInProgress, requestLeave, router, setQuizActive]);

  useEffect(() => {
    return () => setQuizActive(false);
  }, [setQuizActive]);

  function handleCheck(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!currentCard) return;

    const normalized = parseFloat(answerInput.trim().replace(",", "."));
    if (!Number.isFinite(normalized)) return;

    const correct = Math.abs(normalized - currentCard.jawaban_angka) < 0.05;
    setIsCorrect(correct);
    setIsFlipped(true);

    if (correct && !scoredIds.includes(currentCard.id)) {
      setScore((prev) => prev + 1);
      setScoredIds((prev) => [...prev, currentCard.id]);
    }
  }

  function handleRetry() {
    setIsFlipped(false);
    setAnswerInput("");
  }

  function handleNext() {
    if (index + 1 >= cards.length) {
      setQuizActive(false);
      setFinished(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setAnswerInput("");
    setIsFlipped(false);
    setIsCorrect(false);
  }

  function handleRestart() {
    setQuizActive(true);
    setIndex(0);
    setAnswerInput("");
    setIsFlipped(false);
    setIsCorrect(false);
    setScore(0);
    setScoredIds([]);
    setFinished(false);
  }

  return (
    <ProfileGuard>
      {() => (
        <div className="space-y-4 pb-6">
          <BackToMenu className="mb-2" />

          {finished ? (
            <section className="nb-card bg-white p-6 text-center space-y-4">
              <div className="text-5xl">🏆</div>
              <h1 className="font-display font-bold text-2xl text-[#111827]">
                Latihan Flip Card Selesai!
              </h1>
              <div className="nb-card-sm bg-[#FACC15] p-4">
                <div className="text-xs font-bold uppercase text-[#111827]/75">
                  Skor Akhir Kamu
                </div>
                <div className="font-display font-bold text-3xl text-[#111827] mt-1">
                  {score} / {cards.length}
                </div>
              </div>
              <p className="text-sm text-[#111827]/80">
                {score === cards.length
                  ? "Luar biasa! Semua kartu berhasil kamu jawab dengan tepat!"
                  : "Bagus! Terus berlatih agar semua kartu bisa terjawab benar."}
              </p>
              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="nb-btn bg-[#2563EB] text-white py-3 text-sm"
                >
                  🔄 Ulangi Latihan
                </button>
                <Link
                  href="/menu"
                  className="nb-btn bg-white text-[#111827] py-3 text-sm"
                >
                  🏠 Kembali ke Menu Utama
                </Link>
              </div>
            </section>
          ) : (
            <>
              {/* Header Progress */}
              <section className="nb-card bg-[#2563EB] text-white p-4 flex items-center justify-between">
                <div>
                  <h1 className="font-display font-bold text-lg">
                    🃏 Latihan Flip Card
                  </h1>
                  <p className="text-xs text-white/90">
                    Kartu {index + 1} dari {cards.length}
                  </p>
                </div>
                <div className="nb-pill bg-[#FACC15] text-[#111827] px-3 py-1 text-xs font-bold">
                  Skor: {score}
                </div>
              </section>

              {/* 3D Flip Card */}
              <div className="perspective-1000">
                <div
                  className={`relative w-full transition-transform duration-500 preserve-3d ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* Sisi Depan */}
                  <div
                    className={`nb-card bg-white p-5 space-y-4 backface-hidden ${
                      isFlipped ? "invisible" : ""
                    }`}
                  >
                    <div className="inline-block bg-[#FEF08A] border-2 border-[#111827] rounded-md px-2.5 py-0.5 text-xs font-bold">
                      Soal #{currentCard.id}
                    </div>

                    <p className="font-display font-bold text-base text-[#111827] leading-relaxed">
                      {currentCard.soal}
                    </p>

                    <form onSubmit={handleCheck} className="space-y-3">
                      <div>
                        <label
                          htmlFor="flip-answer"
                          className="block text-xs font-bold text-[#111827] mb-1.5"
                        >
                          Jawabanmu ({currentCard.satuan}):
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="flip-answer"
                            type="text"
                            inputMode="decimal"
                            value={answerInput}
                            onChange={(e) => setAnswerInput(e.target.value)}
                            placeholder="Contoh: 89 atau 34,54"
                            required
                            className="nb-input flex-1 px-3.5 py-3 text-base font-bold text-[#111827] placeholder:text-[#111827]/40 placeholder:font-normal placeholder:text-sm"
                          />
                          <span className="nb-card-sm bg-[#FFFDF7] px-3 py-3 text-sm font-bold text-[#111827] shrink-0">
                            {currentCard.satuan}
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="nb-btn w-full bg-[#2563EB] text-white py-3 text-sm"
                      >
                        Cek Jawaban
                      </button>
                    </form>
                  </div>

                  {/* Sisi Belakang */}
                  <div
                    className={`nb-card p-5 space-y-4 backface-hidden rotate-y-180 absolute inset-0 ${
                      isFlipped ? "" : "invisible pointer-events-none"
                    } ${isCorrect ? "bg-[#DCFCE7]" : "bg-[#FEE2E2]"}`}
                  >
                    {isCorrect ? (
                      <>
                        <div className="inline-block bg-[#16A34A] text-white border-2 border-[#111827] rounded-md px-2.5 py-1 text-xs font-bold">
                          ✅ Jawaban Benar!
                        </div>
                        <div className="font-display font-bold text-xl text-[#111827]">
                          {String(currentCard.jawaban_angka).replace(".", ",")}{" "}
                          {currentCard.satuan}
                        </div>
                        <div className="nb-card-sm bg-white p-3.5 space-y-1">
                          <div className="text-xs font-bold text-[#2563EB] uppercase">
                            Cara Penyelesaian:
                          </div>
                          <p className="text-sm text-[#111827] leading-relaxed">
                            {currentCard.penyelesaian}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="nb-btn w-full bg-[#2563EB] text-white py-3 text-sm"
                        >
                          {index + 1 >= cards.length
                            ? "Lihat Ringkasan Skor →"
                            : "Kartu Berikutnya →"}
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="inline-block bg-[#DC2626] text-white border-2 border-[#111827] rounded-md px-2.5 py-1 text-xs font-bold">
                          ❌ Kurang Tepat!
                        </div>
                        <p className="text-sm font-semibold text-[#111827]">
                          Belum tepat, yuk cek rumusnya dulu lalu coba hitung
                          ulang!
                        </p>
                        <div className="nb-card-sm bg-[#FEF08A] p-3.5 space-y-1">
                          <div className="text-xs font-bold text-[#111827]/75 uppercase">
                            Petunjuk Rumus:
                          </div>
                          <div className="font-display font-bold text-sm text-[#111827]">
                            {getFormulaHint(currentCard.soal)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="nb-btn w-full bg-[#FACC15] text-[#111827] py-3 text-sm"
                        >
                          🔄 Coba Hitung Lagi!
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </ProfileGuard>
  );
}
