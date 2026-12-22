import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { parcelData } from "@/lib/parcels";

const query = z.object({
  limit: z.string().regex(/^(?:[1-9]|1[0-5])$/).optional(),
}).strict();

let resetAt = 0;
let reads = 0;

function reply(status: number, body: object, headers: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store", ...headers },
  });
}

export async function GET(request: Request) {
  const token = process.env.PARCEL_READ_TOKEN;
  if (!token || token.length < 32) {
    return reply(503, { error: "Export unavailable" });
  }
  const expected = Buffer.from("Bearer " + token);
  const provided = Buffer.from(request.headers.get("authorization") ?? "");
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return reply(401, { error: "Unauthorized" }, { "WWW-Authenticate": "Bearer" });
  }

  const params = new URL(request.url).searchParams;
  const parsed = query.safeParse(Object.fromEntries(params));
  if (!parsed.success || params.getAll("limit").length > 1) {
    return reply(400, { error: "Use only one limit from 1 to 15" });
  }

  // One export credential per deployment. Counters are local to this process.
  const now = Date.now();
  const configured = Number(process.env.PARCEL_API_QUOTA);
  const quota = Number.isSafeInteger(configured) && configured > 0 ? configured : 60;
  if (now >= resetAt) {
    resetAt = now + 60000;
    reads = 0;
  }
  if (reads >= quota) {
    return reply(429, { error: "Too many reads" }, {
      "Retry-After": String(Math.ceil((resetAt - now) / 1000)),
    });
  }
  reads++;
  const parcels = parcelData.slice(0, Number(parsed.data.limit ?? 15))
    .map(({ id, courier, status }) => ({ id, courier, status }));
  return reply(200, { success: true, count: parcels.length, parcels });
}
