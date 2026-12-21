import { Suspense } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const companyName = process.env.PARCELPROOF_COMPANY_NAME || "ParcelProof";
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F6F8]">
      <Header companyName={companyName} />
      <div className="flex flex-1">
        <Suspense fallback={<div className="hidden w-[250px] shrink-0 bg-[#17191D] md:block" />}>
          <Sidebar />
        </Suspense>
        <main className="min-w-0 flex-1 px-4 py-6 pb-20 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
      <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#E5E7EB] bg-white px-4 py-2.5 text-center text-xs text-[#667085] md:left-[250px]">
        Muhammad Nasir | SP24-BCS-067
      </footer>
    </div>
  );
}
