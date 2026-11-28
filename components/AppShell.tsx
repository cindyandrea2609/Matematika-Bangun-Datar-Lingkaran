import type { ReactNode } from "react";
import { LeaveGuardProvider } from "@/components/LeaveGuardContext";
import Navbar from "@/components/Navbar";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <LeaveGuardProvider>
      <div className="min-h-dvh w-full flex justify-center sm:py-4 sm:px-3">
        <div className="w-full max-w-[480px] min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#FFFDF7] sm:border-[3px] sm:border-[#111827] sm:shadow-[6px_6px_0_#111827] sm:rounded-2xl flex flex-col overflow-x-clip">
          <Navbar />
          <main className="flex-1 px-4 py-5 flex flex-col">{children}</main>
        </div>
      </div>
    </LeaveGuardProvider>
  );
}
