import ParcelList from "@/components/parcels/ParcelList";
import { parcelData } from "@/lib/parcels";

export default function ParcelsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#202329]">Parcel & Shipment Management</h1>
        <p className="mt-1 text-sm text-[#667085]">Track dispatches and inspect associated packing evidence.</p>
      </div>
      <ParcelList parcels={parcelData} />
    </div>
  );
}
