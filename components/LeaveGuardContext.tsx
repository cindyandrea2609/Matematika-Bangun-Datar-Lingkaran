"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface LeaveGuardContextValue {
  setQuizActive: (active: boolean) => void;
  requestLeave: (onConfirm: () => void) => void;
}

const LeaveGuardContext = createContext<LeaveGuardContextValue | null>(null);

export function LeaveGuardProvider({ children }: { children: ReactNode }) {
  const quizActiveRef = useRef(false);
  const pendingActionRef = useRef<(() => void) | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const setQuizActive = useCallback((active: boolean) => {
    quizActiveRef.current = active;
  }, []);

  const requestLeave = useCallback((onConfirm: () => void) => {
    if (!quizActiveRef.current) {
      onConfirm();
      return;
    }
    pendingActionRef.current = onConfirm;
    setModalOpen(true);
  }, []);

  function handleCancel() {
    pendingActionRef.current = null;
    setModalOpen(false);
  }

  function handleConfirmLeave() {
    quizActiveRef.current = false;
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    setModalOpen(false);
    action?.();
  }

  return (
    <LeaveGuardContext.Provider value={{ setQuizActive, requestLeave }}>
      {children}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leave-quiz-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="nb-card bg-white w-full max-w-[380px] p-5 space-y-4 animate-nb-enter">
            <div className="inline-block bg-[#FACC15] text-[#111827] border-2 border-[#111827] rounded-lg px-2.5 py-1 text-xs font-bold">
              ⚠️ Peringatan
            </div>

            <h2
              id="leave-quiz-title"
              className="font-display font-bold text-lg text-[#111827]"
            >
              Yakin mau keluar sekarang?
            </h2>

            <p className="text-sm text-[#111827]/85 leading-relaxed">
              Latihan atau kuisnya bakal ulang dari awal kalau kamu kembali.
              Progres soal yang sedang dikerjakan tidak tersimpan.
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCancel}
                className="nb-btn bg-[#2563EB] text-white py-2.5 px-3 text-sm"
              >
                Lanjut Kerjakan
              </button>
              <button
                type="button"
                onClick={handleConfirmLeave}
                className="nb-btn bg-[#FEE2E2] text-[#111827] py-2.5 px-3 text-sm"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </LeaveGuardContext.Provider>
  );
}

export function useLeaveGuard(): LeaveGuardContextValue {
  const ctx = useContext(LeaveGuardContext);
  if (!ctx) {
    throw new Error("useLeaveGuard must be used inside LeaveGuardProvider");
  }
  return ctx;
}
