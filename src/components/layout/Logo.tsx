import { Shield } from "lucide-react";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DC161F] text-white">
        <Shield size={21} fill="currentColor" strokeWidth={1.5} />
      </div>
      {!compact && (
        <div>
          <div className="text-lg font-extrabold leading-none text-[#202329]">
            Parcel<span className="text-[#DC161F]">Proof</span>
          </div>
          <div className="mt-1 text-[8px] font-bold tracking-[0.18em] text-[#667085]">
            DISPUTE EVIDENCE SYSTEM
          </div>
        </div>
      )}
    </div>
  );
}
