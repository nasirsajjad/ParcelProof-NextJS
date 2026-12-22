"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useRef, useState } from "react";
import type { Parcel } from "@/types/parcel";
import { formatDate } from "@/lib/format";

type EvidenceRow = Pick<Parcel, "id" | "trackingNumber" | "courier" | "evidence">;

export default function EvidenceLibrary({ parcels }: { parcels: EvidenceRow[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<{
    parcel: EvidenceRow;
    type: string;
    date: string;
    image: string;
  } | null>(null);

  const evidence = parcels.flatMap((parcel) =>
    parcel.evidence.map((item) => ({ ...item, parcel }))
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {evidence.map((item, index) => (
          <article
            key={`${item.parcel.id}-${item.type}-${index}`}
            className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
          >
            <button
              type="button"
              onClick={() => {
                setPreview(item);
                dialog.current?.showModal();
              }}
              className="relative block h-44 w-full bg-[#F5F6F8]"
              aria-label={`Preview ${item.type} for ${item.parcel.id}`}
            >
              <Image
                src={item.image}
                alt={`${item.type} for ${item.parcel.id}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#106746]">
                Sample
              </span>
            </button>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-[#202329]">{item.type}</h2>
                  <p className="mt-1 text-xs text-[#667085]">{formatDate(item.date)}</p>
                </div>
                <Link
                  href={`/parcels/${item.parcel.id}`}
                  className="rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-bold text-[#DC161F] hover:bg-[#F5F6F8]"
                >
                  View Parcel
                </Link>
              </div>
              <div className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#667085]">Tracking number</span>
                  <span className="font-bold text-[#202329]">{item.parcel.trackingNumber}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[#667085]">Courier</span>
                  <span className="font-medium">{item.parcel.courier}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Packing evidence preview"
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[92vw] max-w-4xl rounded-xl backdrop:bg-black/65"
      >
        {preview && (
          <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
              <div>
                <h2 className="text-sm font-bold">{preview.type}</h2>
                <p className="mt-1 text-xs text-[#667085]">
                  {preview.parcel.trackingNumber} | {preview.parcel.courier}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="rounded-lg p-2 text-[#667085] hover:bg-[#F5F6F8] hover:text-[#202329]"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>
            <div className="relative h-[60vh] bg-[#F5F6F8]">
              <Image
                src={preview.image}
                alt={`${preview.type} for ${preview.parcel.trackingNumber}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
