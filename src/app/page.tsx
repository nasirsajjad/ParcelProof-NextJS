import Link from "next/link";
import { CheckCircle2, Package, Plus, Truck, Upload } from "lucide-react";
import { parcelData, formatCurrency } from "@/lib/parcels";
import StatusBadge from "@/components/common/StatusBadge";

export default function DashboardPage() {
  const companyName = process.env.PARCELPROOF_COMPANY_NAME || "ParcelProof";
  const delivered = parcelData.filter((parcel) => parcel.status === "Delivered").length;
  const inTransit = parcelData.filter((parcel) => parcel.status === "In Transit").length;
  const pending = parcelData.filter((parcel) => parcel.status === "Pending").length;

  const stats = [
    { label: "Total Parcels", value: parcelData.length, icon: Package, color: "text-[#202329]" },
    { label: "Delivered", value: delivered, icon: CheckCircle2, color: "text-[#16805D]" },
    { label: "In Transit", value: inTransit, icon: Truck, color: "text-[#D97706]" },
    { label: "Pending", value: pending, icon: Package, color: "text-[#667085]" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] md:flex-row md:items-center">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#DC161F]">
            Courier Evidence Dashboard
          </div>
          <h1 className="mt-1 text-2xl font-bold text-[#202329]">Shipment Overview</h1>
          <p className="mt-1 text-sm text-[#667085]">
            Monitor shipments and inspect verified packing records across {companyName}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/parcels" className="inline-flex items-center gap-2 rounded-lg bg-[#DC161F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B90F18]">
            <Plus size={16} /> View Parcels
          </Link>
          <Link href="/evidence" className="inline-flex items-center gap-2 rounded-lg bg-[#17191D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-black">
            <Upload size={16} /> Evidence Library
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#667085]">{stat.label}</span>
                <div className={`rounded-lg bg-[#F5F6F8] p-2 ${stat.color}`}><Icon size={18} /></div>
              </div>
              <div className="text-3xl font-extrabold text-[#202329]">{stat.value}</div>
            </div>
          );
        })}
      </section>

      <section className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <h2 className="text-sm font-bold text-[#202329]">Recent Shipments</h2>
          <Link href="/parcels" className="text-xs font-bold text-[#DC161F]">View all parcels</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F9FA] text-[11px] uppercase tracking-wider text-[#667085]">
              <tr>
                <th className="px-5 py-3">Parcel ID</th>
                <th className="px-5 py-3">Tracking</th>
                <th className="px-5 py-3">Recipient</th>
                <th className="px-5 py-3">Courier</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F1F3]">
              {[...parcelData]
                .sort((a, b) => b.shipmentDate.localeCompare(a.shipmentDate))
                .slice(0, 5)
                .map((parcel) => (
                <tr key={parcel.id} className="hover:bg-[#FAFAFB]">
                  <td className="px-5 py-3.5"><Link href={`/parcels/${parcel.id}`} className="font-bold text-[#DC161F]">{parcel.id}</Link></td>
                  <td className="px-5 py-3.5 font-medium">{parcel.trackingNumber}</td>
                  <td className="px-5 py-3.5">{parcel.recipientName}</td>
                  <td className="px-5 py-3.5">{parcel.courier}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={parcel.status} /></td>
                  <td className="px-5 py-3.5">{formatCurrency(parcel.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
