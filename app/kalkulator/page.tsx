"use client";

import { useMemo, useState } from "react";
import BackToMenu from "@/components/BackToMenu";
import ProfileGuard from "@/components/ProfileGuard";

type KnownType = "r" | "d" | "K" | "L";
type PiOption = "22/7" | "3.14";

const KNOWN_OPTIONS: { id: KnownType; label: string; unit: string }[] = [
  { id: "r", label: "Jari-jari (r)", unit: "cm" },
  { id: "d", label: "Diameter (d)", unit: "cm" },
  { id: "K", label: "Keliling (K)", unit: "cm" },
  { id: "L", label: "Luas (L)", unit: "cm²" },
];

const QUICK_PRESETS: {
  label: string;
  type: KnownType;
  value: string;
  pi: PiOption;
}[] = [
  { label: "r = 7", type: "r", value: "7", pi: "22/7" },
  { label: "r = 14", type: "r", value: "14", pi: "22/7" },
  { label: "d = 28", type: "d", value: "28", pi: "22/7" },
  { label: "r = 10", type: "r", value: "10", pi: "3.14" },
];

function fmt(num: number): string {
  const rounded = Math.round(num * 100) / 100;
  return rounded.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

export default function KalkulatorPage() {
  const [knownType, setKnownType] = useState<KnownType>("r");
  const [inputValue, setInputValue] = useState("7");
  const [piOption, setPiOption] = useState<PiOption>("22/7");
  const [sudutInput, setSudutInput] = useState("");

  const calculation = useMemo(() => {
    const val = parseFloat(inputValue.replace(",", "."));
    if (!Number.isFinite(val) || val <= 0) {
      return null;
    }

    const pi = piOption === "22/7" ? 22 / 7 : 3.14;
    const piLabel = piOption === "22/7" ? "22/7" : "3,14";

    let r = 0;
    const steps: string[] = [];

    if (knownType === "r") {
      r = val;
      steps.push(`Diketahui r = ${fmt(r)} cm, π = ${piLabel}`);
      steps.push(`Diameter: d = 2 × r = 2 × ${fmt(r)} = ${fmt(2 * r)} cm`);
    } else if (knownType === "d") {
      r = val / 2;
      steps.push(`Diketahui d = ${fmt(val)} cm, π = ${piLabel}`);
      steps.push(`Jari-jari: r = d ÷ 2 = ${fmt(val)} ÷ 2 = ${fmt(r)} cm`);
    } else if (knownType === "K") {
      r = val / (2 * pi);
      steps.push(`Diketahui K = ${fmt(val)} cm, π = ${piLabel}`);
      steps.push(
        `r = K ÷ (2 × π) = ${fmt(val)} ÷ (2 × ${piLabel}) = ${fmt(r)} cm`
      );
      steps.push(`Diameter: d = 2 × r = ${fmt(2 * r)} cm`);
    } else {
      r = Math.sqrt(val / pi);
      steps.push(`Diketahui L = ${fmt(val)} cm², π = ${piLabel}`);
      steps.push(`r = √(L ÷ π) = √(${fmt(val)} ÷ ${piLabel}) = ${fmt(r)} cm`);
      steps.push(`Diameter: d = 2 × r = ${fmt(2 * r)} cm`);
    }

    const d = 2 * r;
    const K = 2 * pi * r;
    const L = pi * r * r;

    steps.push(`Keliling: K = 2 × π × r = 2 × ${piLabel} × ${fmt(r)} = ${fmt(K)} cm`);
    steps.push(`Luas: L = π × r² = ${piLabel} × ${fmt(r)}² = ${fmt(L)} cm²`);

    const sudut = parseFloat(sudutInput.replace(",", "."));
    let busur: number | null = null;
    let juring: number | null = null;
    let kelilingJuring: number | null = null;

    if (Number.isFinite(sudut) && sudut > 0 && sudut <= 360) {
      busur = (sudut / 360) * K;
      juring = (sudut / 360) * L;
      kelilingJuring = busur + 2 * r;
      steps.push(
        `Panjang Busur (${fmt(sudut)}°) = (${fmt(sudut)}/360) × ${fmt(K)} = ${fmt(busur)} cm`
      );
      steps.push(
        `Luas Juring (${fmt(sudut)}°) = (${fmt(sudut)}/360) × ${fmt(L)} = ${fmt(juring)} cm²`
      );
      steps.push(
        `Keliling Juring = Busur + 2r = ${fmt(busur)} + ${fmt(2 * r)} = ${fmt(kelilingJuring)} cm`
      );
    }

    return { r, d, K, L, busur, juring, kelilingJuring, sudut, steps };
  }, [knownType, inputValue, piOption, sudutInput]);

  const activeKnown = KNOWN_OPTIONS.find((k) => k.id === knownType)!;

  return (
    <ProfileGuard>
      {() => (
        <div className="space-y-4 pb-6">
          <BackToMenu className="mb-2" />

          <section className="nb-card bg-[#FACC15] p-4">
            <h1 className="font-display font-bold text-xl text-[#111827]">
              🧮 Kalkulator Lingkaran
            </h1>
            <p className="text-xs font-semibold text-[#111827]/80 mt-1">
              Masukkan salah satu nilai yang diketahui untuk melihat hasil dan
              langkah perhitungannya.
            </p>
          </section>

          {/* Form Input */}
          <section className="nb-card bg-white p-4 space-y-4">
            {/* Tombol Coba Cepat */}
            <div>
              <span className="block font-display font-bold text-xs text-[#111827] mb-2">
                Coba Cepat:
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setKnownType(preset.type);
                      setInputValue(preset.value);
                      setPiOption(preset.pi);
                    }}
                    className="nb-btn bg-[#EFF6FF] text-[#111827] px-3 py-1.5 text-xs"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pilih yang diketahui */}
            <div>
              <span className="block font-display font-bold text-xs text-[#111827] mb-2">
                Nilai yang Diketahui:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {KNOWN_OPTIONS.map((opt) => {
                  const active = opt.id === knownType;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setKnownType(opt.id)}
                      className={`nb-btn py-2 px-3 text-xs ${
                        active
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#FFFDF7] text-[#111827]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Angka & Pilih Pi */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2">
                <label
                  htmlFor="calc-value"
                  className="block font-display font-bold text-xs text-[#111827] mb-1.5"
                >
                  Nilai {activeKnown.label} ({activeKnown.unit})
                </label>
                <input
                  id="calc-value"
                  type="text"
                  inputMode="decimal"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Masukkan angka > 0"
                  className="nb-input w-full px-3 py-2.5 text-sm font-bold text-[#111827]"
                />
              </div>

              <div>
                <span className="block font-display font-bold text-xs text-[#111827] mb-1.5">
                  Nilai π
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["22/7", "3.14"] as PiOption[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPiOption(opt)}
                      className={`nb-btn py-2.5 text-xs ${
                        piOption === opt
                          ? "bg-[#FACC15] text-[#111827]"
                          : "bg-white text-[#111827]"
                      }`}
                    >
                      {opt === "3.14" ? "3,14" : opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input Opsional Sudut Pusat */}
            <div>
              <label
                htmlFor="calc-angle"
                className="block font-display font-bold text-xs text-[#111827] mb-1.5"
              >
                Sudut Pusat (°) —{" "}
                <span className="font-normal text-[#111827]/70">
                  Opsional (untuk Busur & Juring)
                </span>
              </label>
              <input
                id="calc-angle"
                type="text"
                inputMode="decimal"
                value={sudutInput}
                onChange={(e) => setSudutInput(e.target.value)}
                placeholder="Contoh: 90 (maks. 360°)"
                className="nb-input w-full px-3 py-2.5 text-sm font-semibold text-[#111827]"
              />
            </div>
          </section>

          {/* Hasil Perhitungan */}
          {calculation ? (
            <section className="nb-card bg-white p-4 space-y-4">
              <h2 className="font-display font-bold text-base text-[#111827]">
                Hasil Perhitungan
              </h2>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="nb-card-sm bg-[#EFF6FF] p-3">
                  <div className="text-[11px] font-bold text-[#111827]/70">
                    Jari-jari (r)
                  </div>
                  <div className="font-display font-bold text-lg text-[#2563EB]">
                    {fmt(calculation.r)} cm
                  </div>
                </div>
                <div className="nb-card-sm bg-[#EFF6FF] p-3">
                  <div className="text-[11px] font-bold text-[#111827]/70">
                    Diameter (d)
                  </div>
                  <div className="font-display font-bold text-lg text-[#2563EB]">
                    {fmt(calculation.d)} cm
                  </div>
                </div>
                <div className="nb-card-sm bg-[#FEF08A] p-3">
                  <div className="text-[11px] font-bold text-[#111827]/70">
                    Keliling (K)
                  </div>
                  <div className="font-display font-bold text-lg text-[#111827]">
                    {fmt(calculation.K)} cm
                  </div>
                </div>
                <div className="nb-card-sm bg-[#FEF08A] p-3">
                  <div className="text-[11px] font-bold text-[#111827]/70">
                    Luas (L)
                  </div>
                  <div className="font-display font-bold text-lg text-[#111827]">
                    {fmt(calculation.L)} cm²
                  </div>
                </div>
              </div>

              {calculation.busur !== null &&
                calculation.juring !== null &&
                calculation.kelilingJuring !== null && (
                  <div className="nb-card-sm bg-[#DCFCE7] p-3.5 space-y-2">
                    <div className="font-display font-bold text-xs text-[#111827] uppercase">
                      Busur & Juring (Sudut {fmt(calculation.sudut)}°)
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 text-sm font-bold text-[#111827]">
                      <div>Panjang Busur: {fmt(calculation.busur)} cm</div>
                      <div>Luas Juring: {fmt(calculation.juring)} cm²</div>
                      <div>
                        Keliling Juring: {fmt(calculation.kelilingJuring)} cm
                      </div>
                    </div>
                  </div>
                )}

              <div className="nb-card-sm bg-[#FFFDF7] p-3.5 space-y-2">
                <div className="font-display font-bold text-xs text-[#111827] uppercase">
                  Rumus & Langkah Perhitungan
                </div>
                <ol className="list-decimal pl-4 space-y-1.5 text-xs font-medium text-[#111827]/90">
                  {calculation.steps.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          ) : (
            <div className="nb-card-sm bg-white p-4 text-center text-xs font-bold text-[#111827]/70">
              Masukkan angka positif (&gt; 0) untuk melihat hasil perhitungan.
            </div>
          )}
        </div>
      )}
    </ProfileGuard>
  );
}
