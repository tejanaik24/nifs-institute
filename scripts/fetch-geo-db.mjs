// Downloads the free DB-IP "IP to City Lite" database (CC BY 4.0, monthly) used
// by src/lib/geo.ts to tag leads with city/state on the VPS. Runs before
// `next build`. Never fails the build: without the file, location is just blank.
import { createWriteStream, existsSync, mkdirSync, renameSync, statSync } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import { createGunzip } from "node:zlib";
import path from "node:path";

const dir = path.join(process.cwd(), "data", "geo");
const file = path.join(dir, "dbip-city-lite.mmdb");
const MAX_AGE_DAYS = 35;

if (existsSync(file) && (Date.now() - statSync(file).mtimeMs) / 864e5 < MAX_AGE_DAYS) {
  console.log("geo db: up to date");
  process.exit(0);
}
mkdirSync(dir, { recursive: true });

const now = new Date();
const months = [0, 1].map((back) => {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - back, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
});

for (const m of months) {
  const url = `https://download.db-ip.com/free/dbip-city-lite-${m}.mmdb.gz`;
  try {
    const res = await fetch(url);
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
    const tmp = file + ".tmp";
    await pipeline(Readable.fromWeb(res.body), createGunzip(), createWriteStream(tmp));
    renameSync(tmp, file);
    console.log(`geo db: downloaded ${m}`);
    process.exit(0);
  } catch (e) {
    console.warn(`geo db: ${m} failed (${e.message})`);
  }
}
console.warn(existsSync(file) ? "geo db: keeping the old file" : "geo db: none — lead location will be blank");
