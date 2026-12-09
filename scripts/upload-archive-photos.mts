/**
 * Upload the Big Sky Treks photos recovered from the Internet Archive copy of
 * bigskytreks.weebly.com (see scripts/new-treks/photos.ts) to Cloudinary.
 *
 * Each photo is downloaded from the archive and pushed under its fixed public
 * id. Photos already on Cloudinary are skipped, so the script can be re-run.
 *
 *   npx tsx scripts/upload-archive-photos.mts            # dry run
 *   npx tsx scripts/upload-archive-photos.mts --apply
 */
import "dotenv/config";
import { cloudinary } from "../lib/cloudinary";
import { ARCHIVE_PHOTOS } from "./new-treks/photos";

const APPLY = process.argv.includes("--apply");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function exists(id: string): Promise<boolean> {
  try {
    await cloudinary.api.resource(id);
    return true;
  } catch {
    return false;
  }
}

async function download(url: string): Promise<Buffer> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "big-sky-treks-photo-restore/1.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt >= 4) throw err;
      await sleep(3000 * attempt);
    }
  }
}

function upload(buffer: Buffer, id: string) {
  return new Promise<{ width: number; height: number; bytes: number }>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ public_id: id, overwrite: false, resource_type: "image" }, (err, result) =>
        err || !result ? reject(err) : resolve(result),
      )
      .end(buffer);
  });
}

let uploaded = 0;
let skipped = 0;
for (const photo of ARCHIVE_PHOTOS) {
  if (await exists(photo.id)) {
    skipped++;
    continue;
  }
  if (!APPLY) {
    console.log(`UPLOAD  ${photo.id}`);
    continue;
  }
  const buffer = await download(photo.source);
  const r = await upload(buffer, photo.id);
  uploaded++;
  console.log(`  ${photo.id} · ${r.width}×${r.height} · ${Math.round(r.bytes / 1024)} KB`);
  await sleep(800); // be gentle with the Internet Archive
}

console.log(
  APPLY
    ? `\nUploaded ${uploaded}, already on Cloudinary ${skipped}.`
    : `\nDry run — ${ARCHIVE_PHOTOS.length - skipped} photo(s) to upload, ${skipped} already there. Re-run with --apply.`,
);
