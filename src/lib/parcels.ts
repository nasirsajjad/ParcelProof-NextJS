import parcels from "@/data/parcels.json";
import type { Parcel } from "@/types/parcel";

export const parcelData = parcels as Parcel[];

export function getParcelById(id: string) {
  return parcelData.find((parcel) => parcel.id === id);
}

export function formatCurrency(value: number) {
  return `PKR ${value.toLocaleString("en-PK")}`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}
