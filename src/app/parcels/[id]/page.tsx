import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Package, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { getParcelById, formatCurrency, formatDate } from "@/lib/parcels";
import StatusBadge from "@/components/common/StatusBadge";

export const instant = false;

export default async function ParcelDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const parcel = getParcelById(id);
  if (!parcel) notFound();

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href="/parcels" className="inline-flex items-center gap-2 text-sm font-semibold text-[#667085] hover:text-[#202329]">
        <ArrowLeft size={16} /> Back to parcels
      </Link>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#DC161F]">Parcel {parcel.id}</div>
            <h1 className="mt-1 text-2xl font-bold text-[#202329]">{parcel.trackingNumber}</h1>
          </div>
          <StatusBadge status={parcel.status} />
        </div>

        <div className="grid gap-6 py-5 md:grid-cols-2">
          <DetailSection title="Shipment Details" icon={<Truck size={17} />}>
            <Detail label="Courier" value={parcel.courier} />
            <Detail label="Shipment date" value={formatDate(parcel.shipmentDate)} />
            <Detail label="Destination" value={parcel.destination} />
            <Detail label="Parcel value" value={formatCurrency(parcel.value)} />
          </DetailSection>
          <DetailSection title="Recipient & Product" icon={<Package size={17} />}>
            <Detail label="Recipient" value={parcel.recipientName} />
            <Detail label="Destination city" value={parcel.destination} />
            <Detail label="Product" value={parcel.product} />
          </DetailSection>
        </div>
      </div>

      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="mb-4 flex items-center gap-2">
          <MapPin size={18} className="text-[#DC161F]" />
          <h2 className="text-base font-bold">Packaging Evidence</h2>
        </div>
        {parcel.evidence.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {parcel.evidence.map((item, index) => (
              <article key={`${item.type}-${index}`} className="overflow-hidden rounded-lg border border-[#E5E7EB]">
                <div className="relative h-48 bg-[#F5F6F8]">
                  <Image src={item.image} alt={`${item.type} evidence`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <div>
                    <div className="text-sm font-bold">{item.type}</div>
                    <div className="mt-0.5 text-xs text-[#667085]">{formatDate(item.date)}</div>
                  </div>
                  <span className="rounded-full bg-[#ECF7F2] px-2.5 py-1 text-[10px] font-bold text-[#16805D]">Verified</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#667085]">No evidence records are associated with this parcel.</p>
        )}
      </section>
    </div>
  );
}

function DetailSection({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-[#E5E7EB] p-4">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-bold">
        <span className="text-[#DC161F]">{icon}</span>{title}
      </h2>
      <dl className="space-y-3">{children}</dl>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#F0F1F3] pb-2 text-sm last:border-0">
      <dt className="text-[#667085]">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
}
