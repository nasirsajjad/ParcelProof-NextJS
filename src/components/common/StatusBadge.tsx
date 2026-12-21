import type { ParcelStatus } from "@/types/parcel";

const styles: Record<ParcelStatus, string> = {
  Delivered: "bg-[#ECF7F2] text-[#106746]",
  "In Transit": "bg-[#FFF7E8] text-[#934800]",
  Pending: "bg-[#EEF2F6] text-[#505968]",
  Returned: "bg-[#FDEBEC] text-[#C62828]",
};

export default function StatusBadge({ status }: { status: ParcelStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${styles[status]}`}>
      {status}
    </span>
  );
}
