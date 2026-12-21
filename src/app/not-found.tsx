import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center text-center">
      <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-8 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#17191D] text-white">
          <Shield size={28} />
        </div>
        <div className="mt-5 text-5xl font-extrabold text-[#DC161F]">404</div>
        <h1 className="mt-2 text-xl font-bold">Record not found</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#667085]">
          The parcel or page you requested does not exist or is no longer available.
        </p>
        <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#DC161F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B90F18]">
          <ArrowLeft size={16} /> Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
