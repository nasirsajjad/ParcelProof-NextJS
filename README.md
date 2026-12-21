# ParcelProof

A Parcel Evidence Management System built with Next.js App Router, TypeScript, Tailwind CSS, local JSON data, and Lucide icons.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variable

Copy `.env.example` to `.env.local`:

```env
PARCELPROOF_COMPANY_NAME=ParcelProof
```

## Available routes

- `/` - shipment dashboard
- `/parcels` - searchable parcel management
- `/parcels/[id]` - parcel details
- `/evidence` - packing evidence library
- `/api/parcels` - JSON parcel endpoint
