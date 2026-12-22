import parcels from "@/data/parcels.json";
import type { Parcel } from "@/types/parcel";

export const parcelData = parcels as Parcel[];

export function getParcelById(id: string) {
  return parcelData.find((parcel) => parcel.id === id);
}

export { formatCurrency, formatDate } from "./format";
