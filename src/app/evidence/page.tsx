import EvidenceLibrary from "@/components/evidence/EvidenceLibrary";
import { parcelData } from "@/lib/parcels";

export default function EvidencePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#202329]">Packing Evidence Library</h1>
        <p className="mt-1 text-sm text-[#667085]">Review evidence records associated with parcel shipments.</p>
      </div>

      <EvidenceLibrary parcels={parcelData.map(({ id, trackingNumber, courier, evidence }) => ({ id, trackingNumber, courier, evidence }))} />
    </div>
  );
}
