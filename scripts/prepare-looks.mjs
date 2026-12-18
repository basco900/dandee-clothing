// Prepares the hero looks from images named look-<attire>.(png|webp) in public/images.
// For each: a reusable alpha mask, the image ratio, and two cut positions that
// fall beside heads rather than through faces. Writes app/lib/looks.json, which the hero reads.
// Runs before `next dev` and `next build`; safe to run any time: `node scripts/prepare-looks.mjs`.
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const imageDir = process.env.LOOKS_DIR ?? path.join(root, "public/images");
const outFile = process.env.LOOKS_OUT ?? path.join(root, "app/lib/looks.json");
const maskDir = path.join(imageDir, "masks");
const ORDER = ["corporate", "native", "vintage", "evening", "resort", "street"];
const DETAILS = {
  corporate: { alt: "A woman in chocolate tailoring and an ivory camisole beside a man in a charcoal suit and black knit." },
  native: {
    alt: "A woman in a champagne iro-and-buba with a sculptural gele beside a man in an embroidered oxblood agbada and fila cap.",
    // Keep both headpieces intact; the automatic head detector cannot see the narrow gap between them.
    cuts: [50, 78],
  },
  vintage: { alt: "A woman and man in tobacco suede jackets, cream and chocolate flared trousers, silk scarf detailing, and leather boots." },
  evening: { alt: "A woman in a one-shoulder black velvet gown beside a man in a black satin-lapel tuxedo and bow tie." },
};

const titleCase = (slug) => slug.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
const rank = (id) => {
  const i = ORDER.findIndex((name) => id.startsWith(name));
  return i < 0 ? ORDER.length : i;
};

/** Top-most opaque row for each 1% column, or null where the column is empty. */
function topProfile(data, width, height, channels) {
  const tops = [];
  for (let p = 0; p < 100; p++) {
    const x = Math.min(width - 1, Math.round(((p + 0.5) / 100) * width));
    let top = null;
    for (let y = 0; y < height; y++) {
      if (data[(y * width + x) * channels + channels - 1] > 128) {
        top = (y / height) * 100;
        break;
      }
    }
    tops.push(top);
  }
  return tops;
}

/** Two cuts inside the figures, each kept clear of head regions. */
function chooseCuts(tops) {
  const filled = tops.map((t, i) => (t === null ? null : i)).filter((i) => i !== null);
  const left = filled[0] ?? 10;
  const right = filled.at(-1) ?? 90;
  const span = right - left;
  const highest = Math.min(...tops.filter((t) => t !== null));
  // Columns whose top sits within 14% of the image height of the highest point are treated as heads.
  const isHead = (i) => tops[i] !== null && tops[i] <= highest + 14;
  const clear = (i) => [-2, -1, 0, 1, 2].every((d) => !isHead(i + d));
  const nearestClear = (target, min) => {
    for (let d = 0; d <= 40; d++) {
      for (const i of [target + d, target - d]) {
        if (i > Math.max(left + 4, min) && i < right - 4 && clear(i)) return i;
      }
    }
    return Math.max(target, min);
  };
  const first = nearestClear(Math.round(left + span * 0.4), left);
  const second = nearestClear(Math.max(Math.round(left + span * 0.7), first + 14), first + 12);
  return [first, second];
}

const files = (await readdir(imageDir)).filter((f) => /^look-[a-z0-9-]+\.(png|webp)$/i.test(f));
if (files.length) await mkdir(maskDir, { recursive: true });

const looks = [];
for (const file of files) {
  const id = file.replace(/^look-/, "").replace(/\.\w+$/, "").toLowerCase();
  const source = path.join(imageDir, file);
  const { width, height, hasAlpha } = await sharp(source).metadata();
  if (!hasAlpha) {
    console.warn(`prepare-looks: ${file} has no transparency, so it is skipped. Remove its background first.`);
    continue;
  }
  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cuts = DETAILS[id]?.cuts ?? chooseCuts(topProfile(data, info.width, info.height, info.channels));

  const maskName = `look-${id}-mask.webp`;
  const maskWidth = 400;
  const maskHeight = Math.round((maskWidth * height) / width);
  const alpha = await sharp(source).resize(maskWidth, maskHeight).ensureAlpha().extractChannel("alpha").toColourspace("b-w").toBuffer();
  await sharp({ create: { width: maskWidth, height: maskHeight, channels: 3, background: "#000" } })
    .joinChannel(alpha)
    .webp({ quality: 60, alphaQuality: 70 })
    .toFile(path.join(maskDir, maskName));

  const name = titleCase(id);
  looks.push({
    id,
    name,
    src: `/images/${file}`,
    mask: `/images/masks/${maskName}`,
    alt: DETAILS[id]?.alt ?? `The ${name.toLowerCase()} look from DanDee.`,
    ratio: Number((width / height).toFixed(4)),
    cuts,
  });
}

looks.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
await writeFile(outFile, `${JSON.stringify(looks, null, 2)}\n`);
console.log(`prepare-looks: ${looks.length} look${looks.length === 1 ? "" : "s"} ready${looks.length ? `: ${looks.map((l) => `${l.name} [${l.cuts.join(", ")}]`).join(", ")}` : " (using the built-in looks)"}.`);
