/**
 * Downloads 1K CC0 (Public Domain) GLTF furniture models and 1K PBR textures
 * from Poly Haven into public/models/sampan-metro-square/furniture/ and
 * public/textures/sampan-metro-square/.
 */

import fs from "node:fs";
import path from "node:path";

const MODELS_DIR = path.resolve("public/models/sampan-metro-square/furniture");
const TEXTURES_DIR = path.resolve("public/textures/sampan-metro-square");

const MODEL_IDS = [
  "Sofa_01",
  "ArmChair_01",
  "coffee_table_round_01",
  "WoodenTable_01",
  "WoodenChair_01",
  "ClassicNightstand_01",
  "ClassicConsole_01",
  "Shelf_01",
  "calathea_orbifolia_01",
];

const TEXTURE_IDS = [
  "laminate_floor_02",
  "marble_01",
  "oak_veneer_01",
  "grey_plaster_02",
];

async function downloadFile(url, destPath) {
  if (fs.existsSync(destPath)) return fs.statSync(destPath).size;
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  return buf.length;
}

async function downloadModel(id) {
  const res = await fetch(`https://api.polyhaven.com/files/${id}`);
  const data = await res.json();
  const gltfEntry = data.gltf?.["1k"]?.gltf;
  if (!gltfEntry) throw new Error(`No 1k gltf for ${id}`);

  const baseDir = path.join(MODELS_DIR, id);
  let totalBytes = 0;

  totalBytes += await downloadFile(gltfEntry.url, path.join(baseDir, `${id}_1k.gltf`));
  for (const [relPath, info] of Object.entries(gltfEntry.include || {})) {
    totalBytes += await downloadFile(info.url, path.join(baseDir, relPath));
  }
  console.log(`Model ${id}: ${(totalBytes / 1024).toFixed(1)} KB`);
}

async function downloadTexture(id) {
  const res = await fetch(`https://api.polyhaven.com/files/${id}`);
  const data = await res.json();
  const baseDir = path.join(TEXTURES_DIR, id);
  let totalBytes = 0;

  for (const mapName of ["Diffuse", "nor_gl", "Rough"]) {
    const entry = data[mapName]?.["1k"]?.jpg;
    if (entry?.url) {
      totalBytes += await downloadFile(entry.url, path.join(baseDir, `${mapName}.jpg`));
    }
  }
  console.log(`Texture ${id}: ${(totalBytes / 1024).toFixed(1)} KB`);
}

async function main() {
  for (const id of MODEL_IDS) {
    await downloadModel(id);
  }
  for (const id of TEXTURE_IDS) {
    await downloadTexture(id);
  }
  console.log("All Poly Haven CC0 assets downloaded successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
