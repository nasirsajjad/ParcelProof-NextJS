"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Parcel } from "@/types/parcel";
import StatusBadge from "@/components/common/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/parcels";

export default function ParcelList({ parcels }: { parcels: Parcel[] }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [courier, setCourier] = useState("All");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return parcels.filter((parcel) => {
      const matchesSearch =
        !query ||
        parcel.trackingNumber.toLowerCase().includes(query) ||
        parcel.recipientName.toLowerCase().includes(query) ||
        parcel.destination.toLowerCase().includes(query) ||
        parcel.id.toLowerCase().includes(query);
      const matchesStatus = status === "All" || parcel.status === status;
      const matchesCourier = courier === "All" || parcel.courier === courier;
      return matchesSearch && matchesStatus && matchesCourier;
    });
  }, [parcels, search, status, courier]);

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    setCourier("All");
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#667085]" size={16} />
            <input
              aria-label="Search parcels"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tracking number, recipient or destination..."
              className="h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#F5F6F8] pl-10 pr-4 text-sm focus:border-[#DC161F] focus:bg-white"
            />
          </div>
          <select
            aria-label="Shipment status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="h-10 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm focus:border-[#DC161F]"
          >
            <option value="All">All statuses</option>
            <option>Delivered</option>
            <option>In Transit</option>
            <option>Pending</option>
            <option>Returned</option>
          </select>
          <select
            aria-label="Courier"
            value={courier}
            onChange={(event) => setCourier(event.target.value)}
            className="h-10 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm focus:border-[#DC161F]"
          >
            <option value="All">All couriers</option>
            <option>TCS</option>
            <option>Leopards</option>
            <option>M&amp;P</option>
            <option>Pakistan Post</option>
            <option>Trax</option>
          </select>
          <button type="button" onClick={clearFilters} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] px-4 text-sm font-semibold text-[#202329] hover:bg-[#F5F6F8]">
            <X size={15} /> Clear filters
          </button>
        </div>
        <p className="mt-3 text-xs text-[#667085]" aria-live="polite">
          {filtered.length} of {parcels.length} parcels
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <PackageEmpty />
            <h2 className="mt-3 text-base font-bold">No parcels found</h2>
            <p className="mt-1 text-sm text-[#667085]">Try a different search or reset the status filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-[11px] uppercase tracking-wider text-[#667085]">
                <tr>
                  <th className="px-4 py-3">Parcel ID</th>
                  <th className="px-4 py-3">Tracking Number</th>
                  <th className="px-4 py-3">Recipient</th>
                  <th className="px-4 py-3">Courier</th>
                  <th className="px-4 py-3">Destination</th>
                  <th className="px-4 py-3">Ship Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Value</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F1F3]">
                {filtered.map((parcel) => (
                  <tr key={parcel.id} className="hover:bg-[#FAFAFB]">
                    <td className="px-4 py-3.5 font-bold">{parcel.id}</td>
                    <td className="px-4 py-3.5 font-medium">{parcel.trackingNumber}</td>
                    <td className="px-4 py-3.5">{parcel.recipientName}</td>
                    <td className="px-4 py-3.5">{parcel.courier}</td>
                    <td className="px-4 py-3.5">{parcel.destination}</td>
                    <td className="px-4 py-3.5">{formatDate(parcel.shipmentDate)}</td>
                    <td className="px-4 py-3.5"><StatusBadge status={parcel.status} /></td>
                    <td className="px-4 py-3.5">{formatCurrency(parcel.value)}</td>
                    <td className="px-4 py-3.5 text-right">
                      <Link aria-label={`View ${parcel.id}`} href={`/parcels/${parcel.id}`} className="font-bold text-[#DC161F]">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function PackageEmpty() {
  return (
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F6F8] text-[#DC161F]">
      <Search size={20} />
    </div>
  );
}
