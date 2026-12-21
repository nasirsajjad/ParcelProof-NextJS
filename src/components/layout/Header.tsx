import Link from "next/link";
import { Search } from "lucide-react";
import Logo from "./Logo";

export default function Header({ companyName }: { companyName: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-[#E5E7EB] bg-white px-4 pl-16 md:px-6 md:pl-6">
      <Link href="/" aria-label="ParcelProof dashboard">
        <Logo />
      </Link>
      <div className="hidden max-w-xl flex-1 px-8 sm:block">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#667085]" size={16} />
          <Link
            href="/parcels"
            className="block h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#F5F6F8] pl-10 pr-4 pt-2.5 text-sm text-[#667085]"
          >
            Open parcel search
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#17191D] text-xs font-bold text-white">
            MN
          </div>
          <div className="hidden text-left lg:block">
            <div className="text-xs font-bold text-[#202329]">Muhammad Nasir</div>
            <div className="text-[11px] text-[#667085]">{companyName}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
