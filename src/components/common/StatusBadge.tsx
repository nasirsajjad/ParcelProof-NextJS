import type { ParcelStatus } from "@/types/parcel";

const styles: Record<ParcelStatus, string> = {
  Delivered: "bg-[#ECF7F2] text-[#16805D]",
  "In Transit": "bg-[#FFF7E8] text-[#D97706]",
  Pending: "bg-[#EEF2F6] text-[#667085]",
  Returned: "bg-[#FDEBEC] text-[#C62828]",
};

export default function StatusBadge({ status }: { status: ParcelStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${styles[status]}`}>
      {status}
    </span>
  );
}
