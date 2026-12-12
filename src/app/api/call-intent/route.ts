import { sql } from "drizzle-orm";
import { db } from "@/db";
import { callCounts } from "@/db/schema";
import { callPlacements, languages } from "@/lib/office";

export async function POST(request: Request) {
  const headers = request.headers;
  const site = headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new Response(null, { status: 403 });
  if (headers.get("dnt") === "1" || headers.get("sec-gpc") === "1") {
    return new Response(null, { status: 204 });
  }
  if (headers.get("content-type") !== "application/json" || Number(headers.get("content-length")) > 128) {
    return new Response(null, { status: 400 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || !("placement" in body) || !("language" in body)) {
    return new Response(null, { status: 400 });
  }
  const placement = callPlacements.find((value) => body.placement === value);
  const language = languages.find((value) => body.language === value);
  if (!placement || !language) return new Response(null, { status: 400 });

  if (!db) return new Response(null, { status: 204 });

  try {
    await db.insert(callCounts)
      .values({ language, placement })
      .onConflictDoUpdate({
        target: [callCounts.day, callCounts.placement, callCounts.language],
        set: { taps: sql`${callCounts.taps} + 1` },
      });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
