export type ParcelStatus = "Delivered" | "In Transit" | "Pending" | "Returned";

export type Evidence = {
  type: string;
  date: string;
  image: string;
};

export type Parcel = {
  id: string;
  trackingNumber: string;
  recipientName: string;
  courier: string;
  destination: string;
  shipmentDate: string;
  status: ParcelStatus;
  value: number;
  product: string;
  evidence: Evidence[];
};
