export interface HeroOption {
  id: string;
  name: string;
  emoji: string;
}

export interface StudentProfile {
  nama: string;
  hero: HeroOption;
  readChapters: string[];
}

export interface UnsurLingkaran {
  nama: string;
  deskripsi: string;
}

export interface ContohSoal {
  judul?: string;
  diketahui: string;
  penyelesaian?: string[];
  langkah?: string[];
}

export interface MateriBab {
  id: string;
  judul: string;
  ringkasan: string;
  unsur?: UnsurLingkaran[];
  rumus?: Record<string, string>;
  contoh_soal?: ContohSoal[];
}

export interface FlipCardItem {
  id: number;
  soal: string;
  jawaban_angka: number;
  satuan: string;
  penyelesaian: string;
}

export interface KuisSingkatItem {
  id: number;
  pertanyaan: string;
  pilihan: string[];
  jawaban_benar: string;
  pembahasan: string;
}

export interface LingkaranData {
  mata_pelajaran: string;
  kelas: number;
  jenjang: string;
  semester: number;
  bab: string;
  konstanta_pi: {
    pecahan: string;
    desimal: number;
  };
  materi: MateriBab[];
  kalkulator_lingkaran: {
    tersedia_input: string[];
    opsi_pi: Array<string | number>;
  };
  flip_cards: FlipCardItem[];
  kuis_singkat: KuisSingkatItem[];
}

export type TipePertanyaanStudiKasus =
  | "pilihan_ganda"
  | "benar_salah"
  | "multi_jawaban";

export interface PertanyaanStudiKasus {
  no: number;
  tipe: TipePertanyaanStudiKasus;
  soal: string;
  pilihan: string[];
  jawaban: string[];
  pembahasan: string;
}

export interface StudiKasusData {
  id: string;
  judul: string;
  topik: string;
  cerita: string;
  data_diketahui: Record<string, string | number>;
  pertanyaan: PertanyaanStudiKasus[];
}
