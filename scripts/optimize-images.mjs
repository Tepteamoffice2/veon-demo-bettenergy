// One-off: client photos (downloaded to a temp dir) -> 4:3 WebP in public/img. Usage: node scripts/optimize-images.mjs <srcDir>
import sharp from "sharp";
import { readdirSync } from "node:fs";
const src = process.argv[2];
for (const f of readdirSync(src)) {
  const name = f.replace(/\.\w+$/, "");
  const img = sharp(`${src}/${f}`).rotate();
  const m = await img.metadata();
  if (name === "logo") {
    const o = await sharp(`${src}/${f}`).trim().resize({ height: 120 }).webp({ quality: 90 }).toFile(`public/img/logo.webp`);
    console.log(name, m.width, m.height, "->", o.width, o.height); continue;
  }
  const o = await img.resize(700, 525, { fit: "cover", position: "attention" }).modulate({ saturation: 1.0 }).normalise({ lower: 1, upper: 99 }).webp({ quality: 74 }).toFile(`public/img/${name}.webp`);
  console.log(name, m.width, m.height, "->", o.width, o.height, o.size);
}
