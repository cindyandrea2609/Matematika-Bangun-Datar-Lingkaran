import lingkaranRaw from "@/data/lingkaran.json";
import studiKasus1Raw from "@/data/studi-kasus/studi-kasus-1.json";
import studiKasus2Raw from "@/data/studi-kasus/studi-kasus-2.json";
import studiKasus3Raw from "@/data/studi-kasus/studi-kasus-3.json";
import studiKasus4Raw from "@/data/studi-kasus/studi-kasus-4.json";
import studiKasus5Raw from "@/data/studi-kasus/studi-kasus-5.json";
import type { HeroOption, LingkaranData, StudiKasusData } from "@/types";

export const HERO_OPTIONS: HeroOption[] = [
  { id: "kucing", name: "Kucing", emoji: "🐱" },
  { id: "kelinci", name: "Kelinci", emoji: "🐰" },
  { id: "panda", name: "Panda", emoji: "🐼" },
  { id: "robot", name: "Robot", emoji: "🤖" },
  { id: "rubah", name: "Rubah", emoji: "🦊" },
  { id: "dino", name: "Dino", emoji: "🦖" },
];

export const lingkaranData: LingkaranData = lingkaranRaw as LingkaranData;

export const studiKasusList: StudiKasusData[] = [
  studiKasus1Raw as StudiKasusData,
  studiKasus2Raw as StudiKasusData,
  studiKasus3Raw as StudiKasusData,
  studiKasus4Raw as StudiKasusData,
  studiKasus5Raw as StudiKasusData,
];

export const TOTAL_MATERI_BAB = lingkaranData.materi.length;
