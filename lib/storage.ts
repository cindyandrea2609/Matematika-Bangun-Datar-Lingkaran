"use client";

import { useSyncExternalStore } from "react";
import { TOTAL_MATERI_BAB } from "@/lib/data";
import type { HeroOption, StudentProfile } from "@/types";

const STORAGE_KEY = "belajar_lingkaran_profile";
export const PROFILE_EVENT = "belajar-lingkaran-profile-updated";

let cachedRaw: string | null | undefined = undefined;
let cachedProfile: StudentProfile | null = null;

function notifyProfileChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PROFILE_EVENT));
  }
}

export function getProfile(): StudentProfile | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedProfile;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedProfile = null;
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    if (!parsed.nama || !parsed.hero?.id) {
      cachedProfile = null;
      return null;
    }

    cachedProfile = {
      nama: parsed.nama,
      hero: parsed.hero,
      readChapters: Array.isArray(parsed.readChapters) ? parsed.readChapters : [],
    };
    return cachedProfile;
  } catch {
    cachedRaw = null;
    cachedProfile = null;
    return null;
  }
}

function subscribeProfile(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(PROFILE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PROFILE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot(): StudentProfile | null | undefined {
  return undefined;
}

export function useStudentProfile(): StudentProfile | null | undefined {
  return useSyncExternalStore(subscribeProfile, getProfile, getServerSnapshot);
}

export function saveProfile(nama: string, hero: HeroOption): StudentProfile {
  const existing = getProfile();
  const profile: StudentProfile = {
    nama: nama.trim(),
    hero,
    readChapters: existing?.readChapters ?? [],
  };

  if (typeof window !== "undefined") {
    const raw = JSON.stringify(profile);
    cachedRaw = raw;
    cachedProfile = profile;
    window.sessionStorage.setItem(STORAGE_KEY, raw);
    notifyProfileChange();
  }

  return profile;
}

export function clearProfile(): void {
  if (typeof window === "undefined") return;
  cachedRaw = null;
  cachedProfile = null;
  window.sessionStorage.removeItem(STORAGE_KEY);
  notifyProfileChange();
}

export function markChapterRead(chapterId: string): StudentProfile | null {
  const profile = getProfile();
  if (!profile) return null;

  if (!profile.readChapters.includes(chapterId)) {
    const updated: StudentProfile = {
      ...profile,
      readChapters: [...profile.readChapters, chapterId],
    };

    if (typeof window !== "undefined") {
      const raw = JSON.stringify(updated);
      cachedRaw = raw;
      cachedProfile = updated;
      window.sessionStorage.setItem(STORAGE_KEY, raw);
      notifyProfileChange();
    }

    return updated;
  }

  return profile;
}

export function getReadProgress(profile: StudentProfile | null): {
  count: number;
  total: number;
  percentage: number;
} {
  const total = TOTAL_MATERI_BAB;
  const count = Math.min(profile?.readChapters.length ?? 0, total);
  const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

  return { count, total, percentage };
}
