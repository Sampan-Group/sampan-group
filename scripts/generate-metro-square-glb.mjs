/**
 * Generates architectural-grade binary GLB 2.0 models for Sampan Metro Square Flats A-F
 * with world-space UVs, clean architectural cutaway walls (2.35 m), rugs, curtains,
 * framed wall art, and multi-part furniture.
 *
 * Output: public/models/sampan-metro-square/flat-{a..f}.glb
 */

import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";

const OUT_DIR = path.resolve("public/models/sampan-metro-square");
fs.mkdirSync(OUT_DIR, { recursive: true });

const W = 8.84;
const D = 11.58;
const H = 2.35; // Clean architectural cutaway height (keeps interior open without hiding walls)

// ---------------------------------------------------------------------------
// Minimal deterministic GLB 2.0 exporter with world-space UVs
// ---------------------------------------------------------------------------
function exportSceneToGLB(scene) {
  scene.updateMatrixWorld(true);

  const materials = [];
  const matIndexMap = new Map();

  function getMatIndex(mat) {
    if (matIndexMap.has(mat)) return matIndexMap.get(mat);
    const idx = materials.length;
    matIndexMap.set(mat, idx);
    const color = mat.color ? mat.color.clone() : new THREE.Color(0xffffff);
    const alpha = mat.transparent ? mat.opacity : 1.0;
    const emissive = mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000);
    const gltfMat = {
      name: mat.name || `mat_${idx}`,
      pbrMetallicRoughness: {
        baseColorFactor: [color.r, color.g, color.b, alpha],
        metallicFactor: mat.metalness ?? 0.04,
        roughnessFactor: mat.roughness ?? 0.8,
      },
      doubleSided: Boolean(mat.side === THREE.DoubleSide),
    };
    if (emissive.r > 0 || emissive.g > 0 || emissive.b > 0) {
      gltfMat.emissiveFactor = [emissive.r, emissive.g, emissive.b];
    }
    if (mat.transparent && alpha < 1.0) {
      gltfMat.alphaMode = "BLEND";
    }
    materials.push(gltfMat);
    return idx;
  }

  const buffers = [];
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const nodes = [];
  let byteOffset = 0;

  function appendBuffer(typedArray, target) {
    const raw = Buffer.from(
      typedArray.buffer,
      typedArray.byteOffset,
      typedArray.byteLength
    );
    const pad = (4 - (raw.length % 4)) % 4;
    const padded = pad > 0 ? Buffer.concat([raw, Buffer.alloc(pad)]) : raw;
    const bvIdx = bufferViews.length;
    bufferViews.push({
      buffer: 0,
      byteOffset,
      byteLength: raw.length,
      ...(target ? { target } : {}),
    });
    buffers.push(padded);
    byteOffset += padded.length;
    return bvIdx;
  }

  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    const geom = obj.geometry;
    const posAttr = geom.getAttribute("position");
    if (!posAttr) return;

    const normAttr = geom.getAttribute("normal");
    const indexAttr = geom.getIndex();

    const posArray = new Float32Array(posAttr.count * 3);
    const normArray = new Float32Array(posAttr.count * 3);
    const uvArray = new Float32Array(posAttr.count * 2);
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(obj.matrixWorld);

    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];

    for (let i = 0; i < posAttr.count; i++) {
      v.fromBufferAttribute(posAttr, i).applyMatrix4(obj.matrixWorld);
      posArray[i * 3] = v.x;
      posArray[i * 3 + 1] = v.y;
      posArray[i * 3 + 2] = v.z;
      if (v.x < min[0]) min[0] = v.x;
      if (v.y < min[1]) min[1] = v.y;
      if (v.z < min[2]) min[2] = v.z;
      if (v.x > max[0]) max[0] = v.x;
      if (v.y > max[1]) max[1] = v.y;
      if (v.z > max[2]) max[2] = v.z;

      if (normAttr) {
        n.fromBufferAttribute(normAttr, i).applyMatrix3(normalMatrix).normalize();
        normArray[i * 3] = n.x;
        normArray[i * 3 + 1] = n.y;
        normArray[i * 3 + 2] = n.z;
      }

      // World-space triplanar UVs (1 UV unit = 1 meter)
      if (Math.abs(n.y) > 0.6) {
        uvArray[i * 2] = v.x * 0.45;
        uvArray[i * 2 + 1] = v.z * 0.45;
      } else if (Math.abs(n.x) > Math.abs(n.z)) {
        uvArray[i * 2] = v.z * 0.45;
        uvArray[i * 2 + 1] = v.y * 0.45;
      } else {
        uvArray[i * 2] = v.x * 0.45;
        uvArray[i * 2 + 1] = v.y * 0.45;
      }
    }

    const posBv = appendBuffer(posArray, 34962);
    const posAcc = accessors.length;
    accessors.push({
      bufferView: posBv,
      componentType: 5126,
      count: posAttr.count,
      type: "VEC3",
      min,
      max,
    });

    const attributes = { POSITION: posAcc };

    if (normAttr) {
      const normBv = appendBuffer(normArray, 34962);
      const normAcc = accessors.length;
      accessors.push({
        bufferView: normBv,
        componentType: 5126,
        count: posAttr.count,
        type: "VEC3",
      });
      attributes.NORMAL = normAcc;
    }

    const uvBv = appendBuffer(uvArray, 34962);
    const uvAcc = accessors.length;
    accessors.push({
      bufferView: uvBv,
      componentType: 5126,
      count: posAttr.count,
      type: "VEC2",
    });
    attributes.TEXCOORD_0 = uvAcc;

    let indicesAcc;
    if (indexAttr) {
      const idxTyped =
        posAttr.count > 65535
          ? new Uint32Array(indexAttr.array)
          : new Uint16Array(indexAttr.array);
      const idxBv = appendBuffer(idxTyped, 34963);
      indicesAcc = accessors.length;
      accessors.push({
        bufferView: idxBv,
        componentType: posAttr.count > 65535 ? 5125 : 5123,
        count: indexAttr.count,
        type: "SCALAR",
      });
    }

    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    const matIdx = getMatIndex(mat);
    const meshIdx = meshes.length;
    meshes.push({
      name: obj.name || `mesh_${meshIdx}`,
      primitives: [
        {
          attributes,
          ...(indicesAcc !== undefined ? { indices: indicesAcc } : {}),
          material: matIdx,
        },
      ],
    });
    nodes.push({ mesh: meshIdx, name: obj.name || `node_${meshIdx}` });
  });

  const gltf = {
    asset: { version: "2.0", generator: "Sampan Metro Square GLB Builder v4" },
    scene: 0,
    scenes: [{ nodes: nodes.map((_, i) => i) }],
    nodes,
    meshes,
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: byteOffset }],
  };

  const jsonStr = JSON.stringify(gltf);
  const jsonBufRaw = Buffer.from(jsonStr, "utf8");
  const jsonPad = (4 - (jsonBufRaw.length % 4)) % 4;
  const jsonBuf =
    jsonPad > 0
      ? Buffer.concat([jsonBufRaw, Buffer.from(" ".repeat(jsonPad), "utf8")])
      : jsonBufRaw;

  const binBuf = Buffer.concat(buffers);
  const totalLength = 12 + 8 + jsonBuf.length + 8 + binBuf.length;

  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4);

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binBuf.length, 0);
  binHeader.writeUInt32LE(0x004e4942, 4);

  return Buffer.concat([header, jsonHeader, jsonBuf, binHeader, binBuf]);
}

// ---------------------------------------------------------------------------
// Architectural PBR Materials
// ---------------------------------------------------------------------------
const MATS = {
  slabBase: new THREE.MeshStandardMaterial({ name: "mat_slab_base", color: 0xeae8e2, roughness: 0.88, metalness: 0.0 }),
  wallCap: new THREE.MeshStandardMaterial({ name: "mat_wall_cap", color: 0xffffff, roughness: 0.85, metalness: 0.0 }),
  wallIvory: new THREE.MeshStandardMaterial({ name: "mat_wall_ivory", color: 0xf5f2eb, roughness: 0.9, metalness: 0.0 }),
  wallExterior: new THREE.MeshStandardMaterial({ name: "mat_wall_exterior", color: 0xe4e1db, roughness: 0.9, metalness: 0.0 }),
  floorLiving: new THREE.MeshStandardMaterial({ name: "mat_floor_marble", color: 0xddd5c8, roughness: 0.38, metalness: 0.02 }),
  floorBed: new THREE.MeshStandardMaterial({ name: "mat_floor_wood", color: 0xc5ad8b, roughness: 0.55, metalness: 0.0 }),
  floorBath: new THREE.MeshStandardMaterial({ name: "mat_floor_bath", color: 0xd2cfc8, roughness: 0.65, metalness: 0.0 }),
  floorKitchen: new THREE.MeshStandardMaterial({ name: "mat_floor_kitchen", color: 0xd7d4cc, roughness: 0.65, metalness: 0.0 }),
  floorVeranda: new THREE.MeshStandardMaterial({ name: "mat_floor_veranda", color: 0xc5c5be, roughness: 0.72, metalness: 0.0 }),
  woodOak: new THREE.MeshStandardMaterial({ name: "mat_wood_oak", color: 0xb99a75, roughness: 0.5, metalness: 0.02 }),
  woodDoor: new THREE.MeshStandardMaterial({ name: "mat_wood_door", color: 0x967454, roughness: 0.45, metalness: 0.02 }),
  woodWalnut: new THREE.MeshStandardMaterial({ name: "mat_wood_walnut", color: 0x967454, roughness: 0.48, metalness: 0.02 }),
  laminateWhite: new THREE.MeshStandardMaterial({ name: "mat_laminate_white", color: 0xe7e4dc, roughness: 0.72, metalness: 0.0 }),
  quartzCounter: new THREE.MeshStandardMaterial({ name: "mat_quartz", color: 0xc9c5be, roughness: 0.3, metalness: 0.02 }),
  fabricBeige: new THREE.MeshStandardMaterial({ name: "mat_fabric_beige", color: 0xe1d9cc, roughness: 0.92, metalness: 0.0 }),
  fabricTaupe: new THREE.MeshStandardMaterial({ name: "mat_fabric_taupe", color: 0xc9bcae, roughness: 0.9, metalness: 0.0 }),
  fabricIvory: new THREE.MeshStandardMaterial({ name: "mat_fabric_ivory", color: 0xf8f6f0, roughness: 0.9, metalness: 0.0 }),
  curtainSheer: new THREE.MeshStandardMaterial({
    name: "mat_curtain_sheer",
    color: 0xe8e2d8,
    roughness: 0.9,
    metalness: 0.0,
    transparent: true,
    opacity: 0.85,
  }),
  accentGreen: new THREE.MeshStandardMaterial({ name: "mat_accent_green", color: 0x889780, roughness: 0.88, metalness: 0.0 }),
  sageGreen: new THREE.MeshStandardMaterial({ name: "mat_sage_green", color: 0x889780, roughness: 0.88, metalness: 0.0 }),
  mullion: new THREE.MeshStandardMaterial({ name: "mat_mullion", color: 0x454a47, roughness: 0.42, metalness: 0.5 }),
  glass: new THREE.MeshStandardMaterial({
    name: "mat_glass",
    color: 0xdce8ed,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
  }),
  ceramic: new THREE.MeshStandardMaterial({ name: "mat_porcelain", color: 0xffffff, roughness: 0.14, metalness: 0.04 }),
  chrome: new THREE.MeshStandardMaterial({ name: "mat_chrome", color: 0xb6b8b7, roughness: 0.25, metalness: 0.85 }),
  darkScreen: new THREE.MeshStandardMaterial({ name: "mat_dark_screen", color: 0x1e2220, roughness: 0.25, metalness: 0.35 }),
  plantLeaf: new THREE.MeshStandardMaterial({ name: "mat_plant_leaf", color: 0x52734d, roughness: 0.72, metalness: 0.0 }),
  lampGlow: new THREE.MeshStandardMaterial({
    name: "mat_lamp_glow",
    color: 0xf8f6f0,
    emissive: 0xfff5e0,
    roughness: 0.4,
    metalness: 0.0,
  }),
  artFrame: new THREE.MeshStandardMaterial({ color: 0x967454, roughness: 0.5, metalness: 0.04 }),
  artCanvas: new THREE.MeshStandardMaterial({ color: 0xf5f2eb, roughness: 0.85, metalness: 0.0 }),
};

function addMesh(parent, geo, mat, x, y, z, rotY = 0) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  parent.add(mesh);
  return mesh;
}

function addBox(parent, w, h, d, x, y, z, mat, rotY = 0) {
  return addMesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, rotY);
}

function addCyl(parent, rt, rb, h, seg, x, y, z, mat, rotX = 0, rotZ = 0) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, seg);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rotX, 0, rotZ);
  parent.add(mesh);
  return mesh;
}

function addRoundedPillow(parent, w, h, d, x, y, z, mat, rotX = 0) {
  const geo = new THREE.SphereGeometry(0.5, 14, 10);
  geo.scale(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.x = rotX;
  parent.add(mesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Wall Builder (Fixed architectural cutaway height + sheer curtains at windows)
// ---------------------------------------------------------------------------
function buildWall(parent, wall) {
  const dx = wall.x2 - wall.x1;
  const dz = wall.z2 - wall.z1;
  const len = Math.hypot(dx, dz);
  if (len < 0.01) return;
  const angle = Math.atan2(dz, dx);
  const wallGroup = new THREE.Group();
  wallGroup.position.set(wall.x1, 0, wall.z1);
  wallGroup.rotation.y = -angle;
  parent.add(wallGroup);

  const mat = wall.exterior ? MATS.wallExterior : MATS.wallIvory;
  const openings = [...(wall.openings || [])].sort((a, b) => a.tStart - b.tStart);
  let cursor = 0;

  const addWallSeg = (sx, segW) => {
    addBox(wallGroup, segW, H - 0.03, wall.thickness, sx + segW / 2, (H - 0.03) / 2, 0, mat);
    addBox(wallGroup, segW, 0.03, wall.thickness + 0.004, sx + segW / 2, H - 0.015, 0, MATS.wallCap);
    addBox(wallGroup, segW, 0.075, wall.thickness + 0.008, sx + segW / 2, 0.0375, 0, MATS.woodOak);
  };

  for (const op of openings) {
    const startX = op.tStart * len;
    const endX = op.tEnd * len;
    const segW = startX - cursor;
    if (segW > 0.01) addWallSeg(cursor, segW);

    const opW = Math.max(0.05, endX - startX);
    const opCenter = startX + opW / 2;
    const head = Math.min(op.headHeight ?? 2.1, H - 0.14);

    if (op.type === "balcony") {
      // Solid waist-high parapet (0.45m) + frosted glass balustrade (0.60m) + aluminium handrail
      addBox(wallGroup, opW, 0.45, wall.thickness, opCenter, 0.225, 0, MATS.wallExterior);
      addBox(wallGroup, opW, 0.56, 0.035, opCenter, 0.73, 0, MATS.glass);
      addBox(wallGroup, opW, 0.045, 0.06, opCenter, 1.03, 0, MATS.mullion);
      addBox(wallGroup, 0.05, 0.6, 0.06, startX + 0.025, 0.75, 0, MATS.mullion);
      addBox(wallGroup, 0.05, 0.6, 0.06, endX - 0.025, 0.75, 0, MATS.mullion);
      cursor = endX;
      continue;
    }

    if (H - head > 0.04) {
      const lintelH = H - head - 0.03;
      addBox(wallGroup, opW, lintelH, wall.thickness, opCenter, head + lintelH / 2, 0, mat);
      addBox(wallGroup, opW, 0.03, wall.thickness + 0.004, opCenter, H - 0.015, 0, MATS.wallCap);
    }

    if (op.type === "window") {
      const sill = op.sillHeight ?? 0.72;
      if (sill > 0.02) {
        addBox(wallGroup, opW, sill, wall.thickness, opCenter, sill / 2, 0, mat);
      }
      const winH = head - sill;
      const winY = sill + winH / 2;
      addBox(wallGroup, opW, 0.035, wall.thickness + 0.018, opCenter, sill + 0.018, 0, MATS.mullion);
      addBox(wallGroup, opW, 0.035, wall.thickness + 0.018, opCenter, head - 0.018, 0, MATS.mullion);
      addBox(wallGroup, 0.035, winH, wall.thickness + 0.018, startX + 0.018, winY, 0, MATS.mullion);
      addBox(wallGroup, 0.035, winH, wall.thickness + 0.018, endX - 0.018, winY, 0, MATS.mullion);
      addBox(wallGroup, 0.025, winH, 0.035, opCenter, winY, 0, MATS.mullion);
      addBox(wallGroup, opW - 0.05, winH - 0.05, 0.016, opCenter, winY, 0, MATS.glass);
    } else if (op.type === "door") {
      addBox(wallGroup, 0.045, head, wall.thickness + 0.018, startX + 0.022, head / 2, 0, MATS.woodWalnut);
      addBox(wallGroup, 0.045, head, wall.thickness + 0.018, endX - 0.022, head / 2, 0, MATS.woodWalnut);
      addBox(wallGroup, opW, 0.045, wall.thickness + 0.018, opCenter, head - 0.022, 0, MATS.woodWalnut);
      const leafW = opW - 0.07;
      const leafGroup = new THREE.Group();
      leafGroup.position.set(startX + 0.035, 0, 0);
      leafGroup.rotation.y = (op.swing ?? 1) * 0.68;
      addBox(leafGroup, leafW, head - 0.04, 0.038, leafW / 2, (head - 0.04) / 2, 0, MATS.woodDoor);
      addCyl(leafGroup, 0.015, 0.015, 0.11, 8, leafW - 0.1, 1.0, 0.03, MATS.chrome, 0, Math.PI / 2);
      wallGroup.add(leafGroup);
    }

    cursor = endX;
  }

  if (len - cursor > 0.01) {
    addWallSeg(cursor, len - cursor);
  }
}

// ---------------------------------------------------------------------------
// Realistic Multi-Part 3D Furniture Builders
// ---------------------------------------------------------------------------
function buildPottedPlant(parent, x, y, z, scale = 1) {
  const p = new THREE.Group();
  p.position.set(x, y, z);
  p.scale.setScalar(scale);
  parent.add(p);

  addCyl(p, 0.15, 0.11, 0.28, 14, 0, 0.14, 0, MATS.ceramic);
  const leaves = [
    [0, 0.42, 0, 0.16, 0.22, 0.16],
    [0.09, 0.36, 0.05, 0.12, 0.16, 0.1],
    [-0.08, 0.38, 0.06, 0.12, 0.18, 0.1],
    [0.02, 0.35, -0.09, 0.12, 0.16, 0.11],
  ];
  for (const [lx, ly, lz, sx, sy, sz] of leaves) {
    const g = new THREE.SphereGeometry(0.5, 10, 8);
    g.scale(sx * 2, sy * 2, sz * 2);
    addMesh(p, g, MATS.plantLeaf, lx, ly, lz);
  }
}

function buildFurniture(parent, item) {
  const g = new THREE.Group();
  g.position.set(item.x, 0, item.z);
  g.rotation.y = item.rotY ?? 0;
  parent.add(g);

  switch (item.kind) {
    case "bed-double": {
      const bw = item.w;
      const bd = item.d;
      // Soft woven area rug beneath bed
      addBox(g, bw + 0.85, 0.015, bd + 0.45, 0, 0.022, 0.15, MATS.fabricTaupe);
      addBox(g, bw + 0.72, 0.016, bd + 0.32, 0, 0.024, 0.15, MATS.fabricBeige);
      // Tapered legs
      for (const lx of [-bw / 2 + 0.08, bw / 2 - 0.08]) {
        for (const lz of [-bd / 2 + 0.08, bd / 2 - 0.08]) {
          addCyl(g, 0.03, 0.02, 0.16, 8, lx, 0.08, lz, MATS.woodWalnut);
        }
      }
      addBox(g, bw, 0.16, bd, 0, 0.22, 0, MATS.woodOak);
      addBox(g, bw + 0.12, 0.96, 0.1, 0, 0.62, -bd / 2 + 0.05, MATS.fabricTaupe);
      addBox(g, bw - 0.08, 0.2, bd - 0.1, 0, 0.4, 0.02, MATS.fabricIvory);
      addBox(g, bw - 0.02, 0.12, bd * 0.62, 0, 0.46, bd * 0.15, MATS.fabricBeige);
      addBox(g, bw + 0.02, 0.05, bd * 0.26, 0, 0.53, bd * 0.31, MATS.sageGreen);
      addRoundedPillow(g, 0.56, 0.14, 0.36, -bw * 0.23, 0.55, -bd / 2 + 0.32, MATS.fabricIvory, 0.25);
      addRoundedPillow(g, 0.56, 0.14, 0.36, bw * 0.23, 0.55, -bd / 2 + 0.32, MATS.fabricIvory, 0.25);
      addRoundedPillow(g, 0.42, 0.13, 0.26, -bw * 0.22, 0.58, -bd / 2 + 0.52, MATS.accentGreen, 0.4);
      addRoundedPillow(g, 0.42, 0.13, 0.26, bw * 0.22, 0.58, -bd / 2 + 0.52, MATS.accentGreen, 0.4);
      // Framed artwork above headboard
      addBox(g, 0.95, 0.62, 0.03, 0, 1.55, -bd / 2 + 0.03, MATS.artFrame);
      addBox(g, 0.86, 0.53, 0.035, 0, 1.55, -bd / 2 + 0.032, MATS.artCanvas);
      // Nightstands rendered via ClassicNightstand_01 GLTF; keep bed + framed art + rug
      break;
    }
    case "wardrobe": {
      addBox(g, item.w, 2.1, item.d, 0, 1.05, 0, MATS.laminateWhite);
      addBox(g, 0.02, 1.98, 0.02, item.w / 2 + 0.01, 1.04, -0.06, MATS.chrome);
      addBox(g, 0.02, 1.98, 0.02, item.w / 2 + 0.01, 1.04, 0.06, MATS.chrome);
      break;
    }
    case "sofa-l":
    case "coffee-table":
    case "tv-console":
    case "dining-set":
    case "veranda-planter":
      // Rendered at runtime using real CC0 Poly Haven GLTF furniture models
      break;
    case "kitchen-counter": {
      addBox(g, 0.62, 0.86, item.d, -item.w / 2 + 0.31, 0.43, 0, MATS.woodOak);
      addBox(g, 0.66, 0.05, item.d + 0.02, -item.w / 2 + 0.31, 0.88, 0, MATS.quartzCounter);
      addBox(g, 0.36, 0.58, item.d - 0.1, -item.w / 2 + 0.18, 1.9, 0, MATS.laminateWhite);
      addBox(g, 0.48, 0.02, 0.62, -item.w / 2 + 0.31, 0.915, -0.38, MATS.darkScreen);
      addBox(g, 0.44, 0.02, 0.52, -item.w / 2 + 0.31, 0.915, 0.38, MATS.chrome);
      addCyl(g, 0.012, 0.012, 0.22, 8, -item.w / 2 + 0.12, 1.02, 0.38, MATS.chrome);
      addBox(g, 0.68, 1.82, 0.68, item.w / 2 - 0.35, 0.91, -item.d / 2 + 0.35, MATS.chrome);
      break;
    }
    case "bath-set": {
      addBox(g, 0.68, 0.78, 0.46, -item.w / 2 + 0.45, 0.39, -item.d / 2 + 0.25, MATS.woodOak);
      addCyl(g, 0.22, 0.18, 0.12, 16, -item.w / 2 + 0.45, 0.84, -item.d / 2 + 0.25, MATS.ceramic);
      addBox(g, 0.55, 0.65, 0.03, -item.w / 2 + 0.45, 1.45, -item.d / 2 + 0.04, MATS.chrome);
      addCyl(g, 0.19, 0.15, 0.38, 16, 0.25, 0.19, -item.d / 2 + 0.34, MATS.ceramic);
      addBox(g, 0.38, 0.36, 0.18, 0.25, 0.56, -item.d / 2 + 0.12, MATS.ceramic);
      addBox(g, 0.02, 1.95, item.d * 0.65, item.w / 2 - 0.8, 0.975, item.d * 0.15, MATS.glass);
      break;
    }
    // veranda-planter handled in first switch case above
    case "rug": {
      addBox(g, item.w, 0.015, item.d, 0, 0.022, 0, MATS.fabricTaupe);
      addBox(g, item.w - 0.2, 0.016, item.d - 0.2, 0, 0.024, 0, MATS.fabricBeige);
      break;
    }
  }
}

// ---------------------------------------------------------------------------
// Flat Definitions (matching floorPlanData.ts)
// ---------------------------------------------------------------------------
function mirrorFlat(base) {
  return {
    rooms: base.rooms.map((r) => ({ ...r, x: W - (r.x + r.w) })),
    walls: base.walls.map((w) => ({
      ...w,
      x1: W - w.x1,
      x2: W - w.x2,
      openings: w.openings?.map((op) => ({
        ...op,
        swing: op.swing === -1 ? 1 : -1,
      })),
    })),
    furniture: base.furniture.map((f) => ({
      ...f,
      x: W - f.x,
      rotY: f.rotY ? -f.rotY : 0,
    })),
  };
}

const flatC = {
  rooms: [
    { kind: "living", x: 3.6, z: 3.5, w: 5.24, d: 6.7 },
    { kind: "bedroom", x: 0, z: 0, w: 3.6, d: 3.6 },
    { kind: "bath", x: 3.6, z: 0, w: 1.65, d: 2.2 },
    { kind: "bedroom", x: 5.25, z: 0, w: 3.59, d: 3.5 },
    { kind: "veranda", x: 8.84, z: 1.4, w: 1.2, d: 2.0 },
    { kind: "kitchen", x: 0, z: 3.6, w: 2.75, d: 2.05 },
    { kind: "bath", x: 0, z: 5.65, w: 2.75, d: 1.9 },
    { kind: "bedroom", x: 0, z: 7.55, w: 3.6, d: 4.03 },
    { kind: "veranda", x: 3.6, z: 10.2, w: 2.55, d: 1.38 },
  ],
  walls: [
    { x1: 0, z1: 0, x2: 8.84, z2: 0, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.42, tEnd: 0.54, sillHeight: 1.35, headHeight: 2.1 }] },
    { x1: 8.84, z1: 0, x2: 8.84, z2: 10.2, thickness: 0.2, exterior: true, openings: [{ type: "door", tStart: 0.22, tEnd: 0.32, headHeight: 2.1, swing: -1 }, { type: "door", tStart: 0.85, tEnd: 0.96, headHeight: 2.1, swing: -1 }] },
    { x1: 8.84, z1: 10.2, x2: 6.15, z2: 10.2, thickness: 0.2, exterior: true },
    { x1: 6.15, z1: 10.2, x2: 6.15, z2: 11.58, thickness: 0.2, exterior: true },
    { x1: 6.15, z1: 11.58, x2: 0, z2: 11.58, thickness: 0.2, exterior: true, openings: [{ type: "balcony", tStart: 0.02, tEnd: 0.4 }] },
    { x1: 0, z1: 11.58, x2: 0, z2: 0, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.38, tEnd: 0.46, sillHeight: 1.35, headHeight: 2.1 }] },
    { x1: 8.84, z1: 1.4, x2: 10.04, z2: 1.4, thickness: 0.12, exterior: true, openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }] },
    { x1: 10.04, z1: 1.34, x2: 10.04, z2: 3.46, thickness: 0.12, exterior: true, openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }] },
    { x1: 10.04, z1: 3.4, x2: 8.84, z2: 3.4, thickness: 0.12, exterior: true, openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }] },
    { x1: 0, z1: 3.6, x2: 3.6, z2: 3.6, thickness: 0.12, openings: [{ type: "door", tStart: 0.78, tEnd: 0.98, headHeight: 2.1, swing: -1 }] },
    { x1: 3.6, z1: 0, x2: 3.6, z2: 3.6, thickness: 0.12 },
    { x1: 5.25, z1: 0, x2: 5.25, z2: 3.5, thickness: 0.12, openings: [{ type: "door", tStart: 0.34, tEnd: 0.58, headHeight: 2.08, swing: 1 }] },
    { x1: 3.6, z1: 2.2, x2: 5.25, z2: 2.2, thickness: 0.12 },
    { x1: 5.25, z1: 3.5, x2: 8.84, z2: 3.5, thickness: 0.12, openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.1, swing: -1 }] },
    { x1: 5.25, z1: 8.35, x2: 5.25, z2: 10.2, thickness: 0.12 },
    { x1: 2.75, z1: 3.6, x2: 2.75, z2: 7.55, thickness: 0.12, openings: [{ type: "arch", tStart: 0.15, tEnd: 0.42, headHeight: 2.15 }, { type: "door", tStart: 0.68, tEnd: 0.9, headHeight: 2.08 }] },
    { x1: 0, z1: 5.65, x2: 2.75, z2: 5.65, thickness: 0.12 },
    { x1: 0, z1: 7.55, x2: 2.75, z2: 7.55, thickness: 0.12 },
    { x1: 3.6, z1: 7.55, x2: 3.6, z2: 11.58, thickness: 0.12, openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.1, swing: -1 }] },
    { x1: 4.45, z1: 10.2, x2: 6.15, z2: 10.2, thickness: 0.12 },
  ],
  furniture: [
    { kind: "bed-double", x: 1.35, z: 1.8, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "wardrobe", x: 3.3, z: 1.1, w: 0.52, d: 1.8 },
    { kind: "bath-set", x: 4.42, z: 1.1, w: 1.4, d: 1.8 },
    { kind: "bed-double", x: 7.45, z: 1.65, w: 1.75, d: 1.9, rotY: -Math.PI / 2 },
    { kind: "wardrobe", x: 5.55, z: 0.95, w: 0.52, d: 1.4 },
    { kind: "kitchen-counter", x: 1.15, z: 4.6, w: 2.1, d: 1.65 },
    { kind: "bath-set", x: 1.35, z: 6.6, w: 2.35, d: 1.5 },
    { kind: "bed-double", x: 1.35, z: 9.6, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "rug", x: 6.75, z: 5.1, w: 3.1, d: 2.3 },
    { kind: "sofa-l", x: 6.75, z: 4.4, w: 2.5, d: 1.65 },
    { kind: "coffee-table", x: 6.75, z: 5.3, w: 0.95, d: 0.65 },
    { kind: "dining-set", x: 4.1, z: 6.6, w: 1.9, d: 1.3, rotY: Math.PI / 2 },
    { kind: "tv-console", x: 6.8, z: 9.6, w: 0.45, d: 1.6, rotY: Math.PI / 2 },
  ],
};

const flatB = {
  rooms: [
    { kind: "living", x: 3.6, z: 5.1, w: 5.24, d: 4.7 },
    { kind: "bedroom", x: 0, z: 0, w: 3.6, d: 3.6 },
    { kind: "bath", x: 3.6, z: 0, w: 2.55, d: 1.75 },
    { kind: "veranda", x: 6.15, z: 0, w: 1.8, d: 1.75 },
    { kind: "bedroom", x: 3.6, z: 1.75, w: 5.24, d: 3.35 },
    { kind: "kitchen", x: 0, z: 3.6, w: 2.75, d: 2.05 },
    { kind: "bath", x: 0, z: 5.65, w: 2.75, d: 1.9 },
    { kind: "bedroom", x: 0, z: 7.55, w: 3.6, d: 4.03 },
    { kind: "veranda", x: 3.6, z: 9.8, w: 2.55, d: 1.78 },
  ],
  walls: [
    { x1: 0, z1: 0, x2: 7.95, z2: 0, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.52, tEnd: 0.66, sillHeight: 1.35, headHeight: 2.1 }, { type: "balcony", tStart: 0.78, tEnd: 0.98 }] },
    { x1: 7.95, z1: 0, x2: 7.95, z2: 1.75, thickness: 0.2, exterior: true },
    { x1: 7.95, z1: 1.75, x2: 8.84, z2: 1.75, thickness: 0.2, exterior: true },
    { x1: 8.84, z1: 1.75, x2: 8.84, z2: 9.8, thickness: 0.2, exterior: true, openings: [{ type: "door", tStart: 0.85, tEnd: 0.97, headHeight: 2.1, swing: -1 }] },
    { x1: 8.84, z1: 9.8, x2: 6.15, z2: 9.8, thickness: 0.2, exterior: true },
    { x1: 6.15, z1: 9.8, x2: 6.15, z2: 11.58, thickness: 0.2, exterior: true },
    { x1: 6.15, z1: 11.58, x2: 0, z2: 11.58, thickness: 0.2, exterior: true, openings: [{ type: "balcony", tStart: 0.02, tEnd: 0.4 }] },
    { x1: 0, z1: 11.58, x2: 0, z2: 0, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.38, tEnd: 0.46, sillHeight: 1.35, headHeight: 2.1 }] },
    { x1: 0, z1: 3.6, x2: 3.6, z2: 3.6, thickness: 0.12, openings: [{ type: "door", tStart: 0.78, tEnd: 0.98, headHeight: 2.1, swing: -1 }] },
    { x1: 3.6, z1: 0, x2: 3.6, z2: 5.1, thickness: 0.12 },
    { x1: 6.15, z1: 0, x2: 6.15, z2: 1.75, thickness: 0.12 },
    { x1: 3.6, z1: 1.75, x2: 6.15, z2: 1.75, thickness: 0.12, openings: [{ type: "door", tStart: 0.68, tEnd: 0.96, headHeight: 2.08, swing: 1 }] },
    { x1: 6.95, z1: 1.75, x2: 7.95, z2: 1.75, thickness: 0.12 },
    { x1: 4.45, z1: 5.1, x2: 8.84, z2: 5.1, thickness: 0.12 },
    { x1: 2.75, z1: 3.6, x2: 2.75, z2: 7.55, thickness: 0.12, openings: [{ type: "arch", tStart: 0.15, tEnd: 0.42, headHeight: 2.15 }, { type: "door", tStart: 0.68, tEnd: 0.9, headHeight: 2.08 }] },
    { x1: 0, z1: 5.65, x2: 2.75, z2: 5.65, thickness: 0.12 },
    { x1: 0, z1: 7.55, x2: 2.75, z2: 7.55, thickness: 0.12 },
    { x1: 3.6, z1: 7.55, x2: 3.6, z2: 11.58, thickness: 0.12, openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.1, swing: -1 }] },
    { x1: 3.6, z1: 9.8, x2: 6.15, z2: 9.8, thickness: 0.12, openings: [{ type: "door", tStart: 0.05, tEnd: 0.38, headHeight: 2.1 }] },
  ],
  furniture: [
    { kind: "bed-double", x: 1.35, z: 1.8, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "wardrobe", x: 3.3, z: 1.1, w: 0.52, d: 1.8 },
    { kind: "bath-set", x: 4.88, z: 0.88, w: 2.1, d: 1.4 },
    { kind: "bed-double", x: 5.1, z: 3.4, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "wardrobe", x: 8.5, z: 2.6, w: 0.52, d: 1.5 },
    { kind: "kitchen-counter", x: 1.15, z: 4.6, w: 2.1, d: 1.65 },
    { kind: "bath-set", x: 1.35, z: 6.6, w: 2.35, d: 1.5 },
    { kind: "bed-double", x: 1.35, z: 9.6, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "rug", x: 6.2, z: 7.7, w: 3.1, d: 2.5 },
    { kind: "sofa-l", x: 6.2, z: 8.8, w: 2.5, d: 1.65, rotY: Math.PI },
    { kind: "coffee-table", x: 6.2, z: 7.65, w: 0.95, d: 0.65 },
    { kind: "tv-console", x: 8.5, z: 7.65, w: 0.45, d: 1.9 },
  ],
};

const flatA = {
  rooms: [
    { kind: "living", x: 3.4, z: 1.65, w: 5.44, d: 6.1 },
    { kind: "veranda", x: 3.4, z: 0, w: 2.05, d: 1.65 },
    { kind: "bedroom", x: 0, z: 0, w: 3.4, d: 3.6 },
    { kind: "kitchen", x: 0, z: 3.6, w: 2.75, d: 2.05 },
    { kind: "bath", x: 0, z: 5.65, w: 2.75, d: 1.9 },
    { kind: "bedroom", x: 0, z: 7.55, w: 3.5, d: 4.03 },
    { kind: "bath", x: 3.5, z: 8.85, w: 1.75, d: 2.73 },
    { kind: "bedroom", x: 5.25, z: 7.75, w: 3.59, d: 3.83 },
    { kind: "veranda", x: 8.84, z: 7.95, w: 1.2, d: 2.2 },
  ],
  walls: [
    { x1: 0, z1: 0, x2: 5.45, z2: 0, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.14, tEnd: 0.46, sillHeight: 0.72, headHeight: 2.1 }, { type: "balcony", tStart: 0.63, tEnd: 0.98 }] },
    { x1: 5.45, z1: 0, x2: 5.45, z2: 1.65, thickness: 0.2, exterior: true },
    { x1: 5.45, z1: 1.65, x2: 8.84, z2: 1.65, thickness: 0.2, exterior: true },
    { x1: 8.84, z1: 1.65, x2: 8.84, z2: 11.58, thickness: 0.2, exterior: true, openings: [{ type: "door", tStart: 0.02, tEnd: 0.11, headHeight: 2.1, swing: -1 }, { type: "door", tStart: 0.66, tEnd: 0.76, headHeight: 2.1, swing: -1 }] },
    { x1: 8.84, z1: 11.58, x2: 0, z2: 11.58, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.68, tEnd: 0.88, sillHeight: 0.72, headHeight: 2.1 }] },
    { x1: 0, z1: 11.58, x2: 0, z2: 0, thickness: 0.2, exterior: true, openings: [{ type: "window", tStart: 0.38, tEnd: 0.46, sillHeight: 1.35, headHeight: 2.1 }] },
    { x1: 8.84, z1: 7.95, x2: 10.04, z2: 7.95, thickness: 0.12, exterior: true, openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }] },
    { x1: 10.04, z1: 7.89, x2: 10.04, z2: 10.21, thickness: 0.12, exterior: true, openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }] },
    { x1: 10.04, z1: 10.15, x2: 8.84, z2: 10.15, thickness: 0.12, exterior: true, openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }] },
    { x1: 0, z1: 3.6, x2: 3.4, z2: 3.6, thickness: 0.12, openings: [{ type: "door", tStart: 0.78, tEnd: 0.98, headHeight: 2.1, swing: -1 }] },
    { x1: 3.4, z1: 0, x2: 3.4, z2: 3.6, thickness: 0.12 },
    { x1: 3.4, z1: 1.65, x2: 5.45, z2: 1.65, thickness: 0.12, openings: [{ type: "door", tStart: 0.05, tEnd: 0.45, headHeight: 2.1 }] },
    { x1: 2.75, z1: 3.6, x2: 2.75, z2: 7.55, thickness: 0.12, openings: [{ type: "arch", tStart: 0.15, tEnd: 0.42, headHeight: 2.15 }, { type: "door", tStart: 0.68, tEnd: 0.9, headHeight: 2.08 }] },
    { x1: 0, z1: 5.65, x2: 2.75, z2: 5.65, thickness: 0.12 },
    { x1: 0, z1: 7.55, x2: 2.75, z2: 7.55, thickness: 0.12 },
    { x1: 3.5, z1: 7.55, x2: 3.5, z2: 11.58, thickness: 0.12, openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.1, swing: -1 }] },
    { x1: 3.5, z1: 8.85, x2: 5.25, z2: 8.85, thickness: 0.12 },
    { x1: 5.25, z1: 8.85, x2: 5.25, z2: 11.58, thickness: 0.12, openings: [{ type: "door", tStart: 0.05, tEnd: 0.34, headHeight: 2.08, swing: -1 }] },
    { x1: 5.25, z1: 7.75, x2: 8.84, z2: 7.75, thickness: 0.12 },
  ],
  furniture: [
    { kind: "bed-double", x: 1.35, z: 1.8, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "wardrobe", x: 3.1, z: 1.1, w: 0.52, d: 1.8 },
    { kind: "kitchen-counter", x: 1.15, z: 4.6, w: 2.1, d: 1.65 },
    { kind: "bath-set", x: 1.35, z: 6.6, w: 2.35, d: 1.5 },
    { kind: "bed-double", x: 1.35, z: 9.6, w: 1.75, d: 2.0, rotY: Math.PI / 2 },
    { kind: "wardrobe", x: 3.2, z: 9.6, w: 0.52, d: 1.6 },
    { kind: "bath-set", x: 4.38, z: 10.2, w: 1.5, d: 2.2, rotY: Math.PI },
    { kind: "bed-double", x: 7.45, z: 9.85, w: 1.75, d: 1.9, rotY: -Math.PI / 2 },
    { kind: "wardrobe", x: 5.55, z: 10.7, w: 0.52, d: 1.4 },
    { kind: "rug", x: 6.65, z: 3.1, w: 3.1, d: 2.3 },
    { kind: "sofa-l", x: 6.65, z: 2.45, w: 2.5, d: 1.65 },
    { kind: "coffee-table", x: 6.65, z: 3.35, w: 0.95, d: 0.65 },
    { kind: "dining-set", x: 6.55, z: 6.1, w: 2.1, d: 1.4 },
  ],
};

const ALL_FLATS = {
  a: flatA,
  b: flatB,
  c: flatC,
  d: mirrorFlat(flatC),
  e: mirrorFlat(flatB),
  f: mirrorFlat(flatA),
};

const ROOM_MAT = {
  living: MATS.floorLiving,
  bedroom: MATS.floorBed,
  kitchen: MATS.floorKitchen,
  bath: MATS.floorBath,
  veranda: MATS.floorVeranda,
};

for (const [id, flat] of Object.entries(ALL_FLATS)) {
  const scene = new THREE.Scene();

  // Per-room structural base slabs so notched corners (e.g. Flat A/F stairwell) stay cut out
  for (const r of flat.rooms) {
    addBox(scene, r.w + 0.18, 0.22, r.d + 0.18, r.x + r.w / 2, -0.11, r.z + r.d / 2, MATS.slabBase);
    addBox(scene, r.w, 0.02, r.d, r.x + r.w / 2, 0.01, r.z + r.d / 2, ROOM_MAT[r.kind] || MATS.floorLiving);
  }
  // Fill recessed Dining/Kitchen corridor alcove (x: 2.75..3.50, z: 3.60..8.85) in Flat A/F
  if (id === "a" || id === "f") {
    const ax = id === "a" ? 2.75 : W - 3.5;
    addBox(scene, 0.85, 0.22, 5.35, ax + 0.425, -0.11, 6.22, MATS.slabBase);
    addBox(scene, 0.85, 0.02, 5.35, ax + 0.425, 0.01, 6.22, MATS.floorLiving);
    const bx = id === "a" ? 3.5 : W - 5.25;
    addBox(scene, 1.75, 0.22, 1.35, bx + 0.875, -0.11, 8.2, MATS.slabBase);
    addBox(scene, 1.75, 0.02, 1.35, bx + 0.875, 0.01, 8.2, MATS.floorLiving);
  }
  if (id === "b" || id === "e") {
    const ax = id === "b" ? 2.75 : W - 3.6;
    addBox(scene, 0.9, 0.22, 4.1, ax + 0.45, -0.11, 5.6, MATS.slabBase);
    addBox(scene, 0.9, 0.02, 4.1, ax + 0.45, 0.01, 5.6, MATS.floorLiving);
  }
  if (id === "c" || id === "d") {
    const ax = id === "c" ? 2.75 : W - 3.6;
    addBox(scene, 0.9, 0.22, 4.1, ax + 0.45, -0.11, 5.6, MATS.slabBase);
    addBox(scene, 0.9, 0.02, 4.1, ax + 0.45, 0.01, 5.6, MATS.floorLiving);
    const bx = id === "c" ? 3.6 : W - 5.25;
    addBox(scene, 1.65, 0.22, 1.35, bx + 0.825, -0.11, 2.85, MATS.slabBase);
    addBox(scene, 1.65, 0.02, 1.35, bx + 0.825, 0.01, 2.85, MATS.floorLiving);
  }

  for (const w of flat.walls) {
    buildWall(scene, w);
  }

  for (const f of flat.furniture) {
    buildFurniture(scene, f);
  }

  const glbBuffer = exportSceneToGLB(scene);
  const outFile = path.join(OUT_DIR, `flat-${id}.glb`);
  fs.writeFileSync(outFile, glbBuffer);
  console.log(`Generated ${outFile} (${(glbBuffer.length / 1024).toFixed(1)} KB)`);
}
