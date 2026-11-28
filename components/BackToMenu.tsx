"use client";

import { useRouter } from "next/navigation";
import { useLeaveGuard } from "@/components/LeaveGuardContext";

interface BackToMenuProps {
  className?: string;
}

export default function BackToMenu({ className = "" }: BackToMenuProps) {
  const router = useRouter();
  const { requestLeave } = useLeaveGuard();

  return (
    <div className={`mb-4 ${className}`}>
      <button
        type="button"
        onClick={() => requestLeave(() => router.push("/menu"))}
        className="nb-btn inline-flex items-center gap-1.5 bg-white text-[#111827] px-3.5 py-2 text-sm"
      >
        <span>←</span>
        <span>Kembali ke Menu</span>
      </button>
    </div>
  );
}
