"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useStudentProfile } from "@/lib/storage";
import type { StudentProfile } from "@/types";

interface ProfileGuardProps {
  children: (profile: StudentProfile) => ReactNode;
}

export default function ProfileGuard({ children }: ProfileGuardProps) {
  const router = useRouter();
  const profile = useStudentProfile();

  useEffect(() => {
    if (profile === null) {
      router.replace("/");
    }
  }, [profile, router]);

  if (!profile) {
    return (
      <div className="flex-1 flex items-center justify-center py-12">
        <div className="nb-card-sm bg-white px-5 py-4 text-sm font-bold text-[#111827]">
          Memuat profil siswa...
        </div>
      </div>
    );
  }

  return <>{children(profile)}</>;
}
