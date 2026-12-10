import { readFileSync } from "node:fs";
import { isIP } from "node:net";
import path from "node:path";
import { Reader, type CityResponse } from "maxmind";
import { NextRequest } from "next/server";

// Visitor location for lead tagging (city + state). No popup, no third-party
// service. On Vercel the edge network sends x-vercel-ip-* headers (state as a
// short code, e.g. "AP"). On the VPS (Coolify/Traefik, moved 2026-12-10) those
// headers do not exist, so the visitor IP is looked up in the offline DB-IP
// "IP to City Lite" file shipped with the app (state as a full name, e.g.
// "Andhra Pradesh"). The IP never leaves the server. Empty = "unknown".
// DB-IP Lite is CC BY 4.0: the dashboard layout carries the required credit.
// The file is downloaded at build time by scripts/fetch-geo-db.mjs.

const DB_FILE = path.join(process.cwd(), "data", "geo", "dbip-city-lite.mmdb");
let reader: Reader<CityResponse> | null | undefined;

// Loaded lazily (~130 MB in memory): only enquiry forms need it.
function getReader(): Reader<CityResponse> | null {
  if (reader !== undefined) return reader;
  try {
    reader = new Reader<CityResponse>(readFileSync(DB_FILE));
  } catch {
    reader = null;
  }
  return reader;
}

// Traefik overwrites X-Forwarded-For / X-Real-Ip sent by untrusted clients, so
// X-Real-Ip (or the last X-Forwarded-For hop) is the real visitor address.
function clientIp(request: NextRequest): string {
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const hops = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return hops[hops.length - 1] ?? "";
}

export function lookupIp(ip: string): { city: string; state: string } {
  if (!isIP(ip)) return { city: "", state: "" };
  try {
    const hit = getReader()?.get(ip);
    return {
      city: hit?.city?.names?.en ?? "",
      state: hit?.subdivisions?.[0]?.names?.en ?? "",
    };
  } catch {
    return { city: "", state: "" };
  }
}

export function getRequestLocation(request: NextRequest): { city: string; state: string } {
  const rawCity = request.headers.get("x-vercel-ip-city") ?? "";
  let city = rawCity;
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity);
    } catch {
      // Malformed header value — keep the raw string rather than losing the submission.
    }
  }
  const state = request.headers.get("x-vercel-ip-country-region") ?? "";
  if (city || state) return { city, state };

  const ip = clientIp(request);
  return ip ? lookupIp(ip) : { city: "", state: "" };
}
