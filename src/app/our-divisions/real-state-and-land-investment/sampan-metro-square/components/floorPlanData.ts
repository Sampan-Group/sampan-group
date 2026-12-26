export type FlatId = "A" | "B" | "C" | "D" | "E" | "F";

export type RoomKind =
  | "living"
  | "bedroom"
  | "kitchen"
  | "bath"
  | "veranda";

export interface RoomSpec {
  id: string;
  label: string;
  shortLabel: string;
  kind: RoomKind;
  /** Bounds in meters within the unit footprint (x: West->East, z: North->South) */
  x: number;
  z: number;
  w: number;
  d: number;
  /** Camera focus position [x, y, z] in isometric/orbit view */
  cameraPos: [number, number, number];
  /** Camera look-at target [x, y, z] */
  target: [number, number, number];
  /** First-person eye position [x, y, z] */
  walkPos: [number, number, number];
  description: string;
}

export interface WallSegment {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  thickness: number;
  /** Exterior walls are taller/thicker and can host windows */
  exterior?: boolean;
  /** Openings along the wall (tStart, tEnd in 0..1 normalized along segment) */
  openings?: Array<{
    type: "door" | "window" | "arch" | "balcony";
    tStart: number;
    tEnd: number;
    sillHeight?: number;
    headHeight?: number;
    /** 1 = default swing, -1 = reversed swing */
    swing?: 1 | -1;
  }>;
}

export interface FurnitureSpec {
  kind:
    | "bed-double"
    | "bed-single"
    | "wardrobe"
    | "sofa-l"
    | "coffee-table"
    | "tv-console"
    | "dining-set"
    | "kitchen-counter"
    | "bath-set"
    | "veranda-planter"
    | "rug";
  x: number;
  z: number;
  w: number;
  d: number;
  /** Rotation around Y axis in radians */
  rotY?: number;
}

export interface FlatDefinition {
  id: FlatId;
  name: string;
  netAreaSqFt: number;
  grossAreaSqFt: number;
  orientation: string;
  positionLabel: string;
  widthM: number;
  depthM: number;
  ceilingHeightM: number;
  glbPath: string;
  rooms: RoomSpec[];
  walls: WallSegment[];
  furniture: FurnitureSpec[];
  entryPoint: [number, number];
}

const W = 8.84; // ~29 ft
const D = 11.58; // ~38 ft
const H = 3.048; // 10 ft ceiling

/**
 * Helper to mirror a FlatDefinition horizontally across x = W / 2
 * so Flat D mirrors C, Flat E mirrors B, and Flat F mirrors A
 * matching Page 11 of the Sampan Metro Square brochure.
 */
function mirrorFlatX(
  base: Omit<FlatDefinition, "id" | "name" | "orientation" | "positionLabel" | "glbPath">,
  meta: Pick<FlatDefinition, "id" | "name" | "orientation" | "positionLabel" | "glbPath">
): FlatDefinition {
  return {
    ...meta,
    netAreaSqFt: base.netAreaSqFt,
    grossAreaSqFt: base.grossAreaSqFt,
    widthM: base.widthM,
    depthM: base.depthM,
    ceilingHeightM: base.ceilingHeightM,
    entryPoint: [W - base.entryPoint[0], base.entryPoint[1]],
    rooms: base.rooms.map((r) => {
      const mx = W - (r.x + r.w);
      return {
        ...r,
        x: mx,
        cameraPos: [W - r.cameraPos[0], r.cameraPos[1], r.cameraPos[2]],
        target: [W - r.target[0], r.target[1], r.target[2]],
        walkPos: [W - r.walkPos[0], r.walkPos[1], r.walkPos[2]],
      };
    }),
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

// ============================================================================
// FLAT C (Top-Left on Page 11) -> Mirrored to FLAT D (Top-Right)
// ============================================================================
const flatC: FlatDefinition = {
  id: "C",
  name: "Flat No. C",
  netAreaSqFt: 1100,
  grossAreaSqFt: 1300,
  orientation: "North-West Corner",
  positionLabel: "Upper-Left Wing (Page 11)",
  widthM: W,
  depthM: D,
  ceilingHeightM: H,
  glbPath: "/models/sampan-metro-square/flat-c.glb",
  entryPoint: [8.4, 9.1],
  rooms: [
    {
      id: "dining-living",
      label: "Dining Cum Drawing",
      shortLabel: "Living & Dining",
      kind: "living",
      x: 3.6,
      z: 3.5,
      w: 5.24,
      d: 6.7,
      cameraPos: [7.8, 5.4, 10.4],
      target: [6.0, 0.7, 6.8],
      walkPos: [6.0, 1.62, 6.8],
      description: "Central open-plan family living and 6-seater dining hall with natural light from dual verandas.",
    },
    {
      id: "bed-1",
      label: "Master Bedroom",
      shortLabel: "Bed 1",
      kind: "bedroom",
      x: 0,
      z: 0,
      w: 3.6,
      d: 3.6,
      cameraPos: [4.4, 4.4, 4.5],
      target: [1.8, 0.6, 1.8],
      walkPos: [1.8, 1.62, 2.2],
      description: "North-West primary bedroom with East-facing bed and full-height wardrobe.",
    },
    {
      id: "bath-1",
      label: "Attached Bath",
      shortLabel: "Bath 1",
      kind: "bath",
      x: 3.6,
      z: 0,
      w: 1.65,
      d: 2.2,
      cameraPos: [4.8, 3.8, 4.2],
      target: [4.42, 0.6, 1.1],
      walkPos: [4.42, 1.62, 1.2],
      description: "En-suite bathroom serving Bedroom 2.",
    },
    {
      id: "bed-2",
      label: "Bedroom 2",
      shortLabel: "Bed 2",
      kind: "bedroom",
      x: 5.25,
      z: 0,
      w: 3.59,
      d: 3.5,
      cameraPos: [8.6, 4.6, 4.8],
      target: [7.0, 0.6, 1.75],
      walkPos: [7.0, 1.62, 2.1],
      description: "North-East bedroom opening onto the projecting East veranda.",
    },
    {
      id: "ver-north",
      label: "East Veranda",
      shortLabel: "Veranda 1",
      kind: "veranda",
      x: 8.84,
      z: 1.4,
      w: 1.2,
      d: 2.0,
      cameraPos: [11.2, 4.4, 4.4],
      target: [9.44, 0.5, 2.4],
      walkPos: [9.44, 1.62, 2.4],
      description: "Cantilevered veranda projecting from Bedroom 2 into the green void.",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      shortLabel: "Kitchen",
      kind: "kitchen",
      x: 0,
      z: 3.6,
      w: 2.75,
      d: 2.05,
      cameraPos: [4.5, 4.0, 5.2],
      target: [1.35, 0.7, 4.6],
      walkPos: [1.7, 1.62, 4.6],
      description: "Ergonomic kitchen with countertop prep zone, 4-burner hob, and sink.",
    },
    {
      id: "bath-2",
      label: "Common Bath",
      shortLabel: "Bath 2",
      kind: "bath",
      x: 0,
      z: 5.65,
      w: 2.75,
      d: 1.9,
      cameraPos: [4.5, 3.8, 7.2],
      target: [1.35, 0.6, 6.6],
      walkPos: [1.7, 1.62, 6.6],
      description: "Central common bathroom positioned between the kitchen and southern bedroom.",
    },
    {
      id: "bed-3",
      label: "Bedroom 3",
      shortLabel: "Bed 3",
      kind: "bedroom",
      x: 0,
      z: 7.55,
      w: 3.6,
      d: 4.03,
      cameraPos: [4.8, 4.6, 12.2],
      target: [1.8, 0.6, 9.6],
      walkPos: [1.8, 1.62, 9.4],
      description: "South-West bedroom with East-facing bed and direct access from the dining hall.",
    },
    {
      id: "ver-south",
      label: "South Veranda",
      shortLabel: "Veranda 2",
      kind: "veranda",
      x: 3.6,
      z: 10.2,
      w: 2.55,
      d: 1.38,
      cameraPos: [6.2, 4.2, 13.0],
      target: [4.88, 0.5, 10.9],
      walkPos: [4.88, 1.62, 10.8],
      description: "Breezy recessed veranda facing the landscaped courtyard void.",
    },
  ],
  walls: [
    // Perimeter (excluding bottom-right Void notch x: 6.15..8.84, z: 10.20..11.58)
    {
      x1: 0, z1: 0, x2: 8.84, z2: 0, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.42, tEnd: 0.54, sillHeight: 1.35, headHeight: 2.25 },
      ],
    },
    {
      x1: 8.84, z1: 0, x2: 8.84, z2: 10.2, thickness: 0.2, exterior: true,
      openings: [
        { type: "door", tStart: 0.22, tEnd: 0.32, headHeight: 2.15, swing: -1 }, // Door to cantilevered Veranda 1
        { type: "door", tStart: 0.85, tEnd: 0.96, headHeight: 2.15, swing: -1 }, // Main entrance inward
      ],
    },
    { x1: 8.84, z1: 10.2, x2: 6.15, z2: 10.2, thickness: 0.2, exterior: true },
    { x1: 6.15, z1: 10.2, x2: 6.15, z2: 11.58, thickness: 0.2, exterior: true },
    {
      x1: 6.15, z1: 11.58, x2: 0, z2: 11.58, thickness: 0.2, exterior: true,
      openings: [
        { type: "balcony", tStart: 0.02, tEnd: 0.4 },
      ],
    },
    {
      x1: 0, z1: 11.58, x2: 0, z2: 0, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.38, tEnd: 0.46, sillHeight: 1.35, headHeight: 2.25 },
      ],
    },
    // Cantilevered Veranda 1 railings (x: 8.84..10.04, z: 1.40..3.40)
    {
      x1: 8.84, z1: 1.4, x2: 10.04, z2: 1.4, thickness: 0.12, exterior: true,
      openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }],
    },
    {
      x1: 10.04, z1: 1.34, x2: 10.04, z2: 3.46, thickness: 0.12, exterior: true,
      openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }],
    },
    {
      x1: 10.04, z1: 3.4, x2: 8.84, z2: 3.4, thickness: 0.12, exterior: true,
      openings: [{ type: "balcony", tStart: 0.0, tEnd: 1.0 }],
    },
    // Interior partitions
    {
      x1: 0, z1: 3.6, x2: 3.6, z2: 3.6, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.78, tEnd: 0.98, headHeight: 2.15, swing: -1 }],
    },
    { x1: 3.6, z1: 0, x2: 3.6, z2: 3.6, thickness: 0.12 },
    {
      x1: 5.25, z1: 0, x2: 5.25, z2: 3.5, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.34, tEnd: 0.58, headHeight: 2.1, swing: 1 }],
    },
    { x1: 3.6, z1: 2.2, x2: 5.25, z2: 2.2, thickness: 0.12 },
    {
      x1: 5.25, z1: 3.5, x2: 8.84, z2: 3.5, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.15, swing: -1 }],
    },
    { x1: 5.25, z1: 8.35, x2: 5.25, z2: 10.2, thickness: 0.12 },
    {
      x1: 2.75, z1: 3.6, x2: 2.75, z2: 7.55, thickness: 0.12,
      openings: [
        { type: "arch", tStart: 0.15, tEnd: 0.42, headHeight: 2.2 },
        { type: "door", tStart: 0.68, tEnd: 0.9, headHeight: 2.1 },
      ],
    },
    { x1: 0, z1: 5.65, x2: 2.75, z2: 5.65, thickness: 0.12 },
    { x1: 0, z1: 7.55, x2: 2.75, z2: 7.55, thickness: 0.12 },
    {
      x1: 3.6, z1: 7.55, x2: 3.6, z2: 11.58, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.15, swing: -1 }],
    },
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

const flatD: FlatDefinition = mirrorFlatX(flatC, {
  id: "D",
  name: "Flat No. D",
  orientation: "North-East Corner",
  positionLabel: "Upper-Right Wing (Page 11)",
  glbPath: "/models/sampan-metro-square/flat-d.glb",
});

// ============================================================================
// FLAT B (Middle-Left on Page 11) -> Mirrored to FLAT E (Middle-Right)
// ============================================================================
const flatB: FlatDefinition = {
  id: "B",
  name: "Flat No. B",
  netAreaSqFt: 1100,
  grossAreaSqFt: 1300,
  orientation: "West-Central Wing",
  positionLabel: "Middle-Left Wing (Page 11)",
  widthM: W,
  depthM: D,
  ceilingHeightM: H,
  glbPath: "/models/sampan-metro-square/flat-b.glb",
  entryPoint: [8.4, 9.2],
  rooms: [
    {
      id: "dining-living",
      label: "Dining Cum Drawing",
      shortLabel: "Living & Dining",
      kind: "living",
      x: 3.6,
      z: 5.1,
      w: 5.24,
      d: 4.7,
      cameraPos: [7.8, 5.4, 10.6],
      target: [6.0, 0.7, 7.45],
      walkPos: [6.0, 1.62, 7.4],
      description: "Spacious central living and dining core linking all three bedrooms and dual verandas.",
    },
    {
      id: "bed-1",
      label: "Bedroom 1",
      shortLabel: "Bed 1",
      kind: "bedroom",
      x: 0,
      z: 0,
      w: 3.6,
      d: 3.6,
      cameraPos: [4.4, 4.4, 4.5],
      target: [1.8, 0.6, 1.8],
      walkPos: [1.8, 1.62, 2.2],
      description: "North-West bedroom with East-facing bed and full-height wardrobe.",
    },
    {
      id: "bath-1",
      label: "Attached Bath",
      shortLabel: "Bath 1",
      kind: "bath",
      x: 3.6,
      z: 0,
      w: 2.55,
      d: 1.75,
      cameraPos: [5.4, 3.8, 3.8],
      target: [4.85, 0.6, 0.88],
      walkPos: [4.85, 1.62, 0.95],
      description: "Attached bathroom serving the primary suite.",
    },
    {
      id: "ver-north",
      label: "Upper Veranda",
      shortLabel: "Veranda 1",
      kind: "veranda",
      x: 6.15,
      z: 0,
      w: 1.8,
      d: 1.75,
      cameraPos: [8.4, 4.2, 3.8],
      target: [7.05, 0.5, 0.88],
      walkPos: [7.05, 1.62, 0.9],
      description: "Upper courtyard veranda overlooking the planted central lightwell.",
    },
    {
      id: "bed-2",
      label: "Master Bedroom",
      shortLabel: "Bed 2",
      kind: "bedroom",
      x: 3.6,
      z: 1.75,
      w: 5.24,
      d: 3.35,
      cameraPos: [8.8, 4.6, 5.4],
      target: [6.2, 0.6, 3.4],
      walkPos: [6.2, 1.62, 3.4],
      description: "Primary suite with private veranda access and attached bath.",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      shortLabel: "Kitchen",
      kind: "kitchen",
      x: 0,
      z: 3.6,
      w: 2.75,
      d: 2.05,
      cameraPos: [4.5, 4.0, 5.3],
      target: [1.35, 0.7, 4.6],
      walkPos: [1.7, 1.62, 4.6],
      description: "Well-ventilated kitchen with natural wood cabinetry and quartz worktop.",
    },
    {
      id: "bath-2",
      label: "Common Bath",
      shortLabel: "Bath 2",
      kind: "bath",
      x: 0,
      z: 5.65,
      w: 2.75,
      d: 1.9,
      cameraPos: [4.5, 3.8, 7.3],
      target: [1.35, 0.6, 6.6],
      walkPos: [1.7, 1.62, 6.6],
      description: "Common bathroom serving the living area and West bedroom.",
    },
    {
      id: "bed-3",
      label: "Bedroom 3",
      shortLabel: "Bed 3",
      kind: "bedroom",
      x: 0,
      z: 7.55,
      w: 3.6,
      d: 4.03,
      cameraPos: [4.8, 4.6, 12.2],
      target: [1.8, 0.6, 9.6],
      walkPos: [1.8, 1.62, 9.4],
      description: "South-West bedroom with East-facing bed and generous daylight.",
    },
    {
      id: "ver-south",
      label: "Courtyard Veranda",
      shortLabel: "Veranda 2",
      kind: "veranda",
      x: 3.6,
      z: 9.8,
      w: 2.55,
      d: 1.78,
      cameraPos: [6.2, 4.2, 13.0],
      target: [4.88, 0.5, 10.7],
      walkPos: [4.88, 1.62, 10.6],
      description: "Private balcony overlooking the central green void.",
    },
  ],
  walls: [
    // Perimeter (excluding top-right & bottom-right stairwell notches)
    {
      x1: 0, z1: 0, x2: 7.95, z2: 0, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.52, tEnd: 0.66, sillHeight: 1.35, headHeight: 2.25 },
        { type: "balcony", tStart: 0.78, tEnd: 0.98 },
      ],
    },
    { x1: 7.95, z1: 0, x2: 7.95, z2: 1.75, thickness: 0.2, exterior: true },
    { x1: 7.95, z1: 1.75, x2: 8.84, z2: 1.75, thickness: 0.2, exterior: true },
    {
      x1: 8.84, z1: 1.75, x2: 8.84, z2: 9.8, thickness: 0.2, exterior: true,
      openings: [
        { type: "door", tStart: 0.85, tEnd: 0.97, headHeight: 2.15, swing: -1 }, // Main entrance inward
      ],
    },
    { x1: 8.84, z1: 9.8, x2: 6.15, z2: 9.8, thickness: 0.2, exterior: true },
    { x1: 6.15, z1: 9.8, x2: 6.15, z2: 11.58, thickness: 0.2, exterior: true },
    {
      x1: 6.15, z1: 11.58, x2: 0, z2: 11.58, thickness: 0.2, exterior: true,
      openings: [
        { type: "balcony", tStart: 0.02, tEnd: 0.4 },
      ],
    },
    {
      x1: 0, z1: 11.58, x2: 0, z2: 0, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.38, tEnd: 0.46, sillHeight: 1.35, headHeight: 2.25 },
      ],
    },
    // Interior partitions
    {
      x1: 0, z1: 3.6, x2: 3.6, z2: 3.6, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.78, tEnd: 0.98, headHeight: 2.15, swing: -1 }],
    },
    { x1: 3.6, z1: 0, x2: 3.6, z2: 5.1, thickness: 0.12 },
    { x1: 6.15, z1: 0, x2: 6.15, z2: 1.75, thickness: 0.12 },
    {
      x1: 3.6, z1: 1.75, x2: 6.15, z2: 1.75, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.68, tEnd: 0.96, headHeight: 2.1, swing: 1 }],
    },
    { x1: 6.95, z1: 1.75, x2: 7.95, z2: 1.75, thickness: 0.12 },
    { x1: 4.45, z1: 5.1, x2: 8.84, z2: 5.1, thickness: 0.12 },
    {
      x1: 2.75, z1: 3.6, x2: 2.75, z2: 7.55, thickness: 0.12,
      openings: [
        { type: "arch", tStart: 0.15, tEnd: 0.42, headHeight: 2.2 },
        { type: "door", tStart: 0.68, tEnd: 0.9, headHeight: 2.1 },
      ],
    },
    { x1: 0, z1: 5.65, x2: 2.75, z2: 5.65, thickness: 0.12 },
    { x1: 0, z1: 7.55, x2: 2.75, z2: 7.55, thickness: 0.12 },
    {
      x1: 3.6, z1: 7.55, x2: 3.6, z2: 11.58, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.15, swing: -1 }],
    },
    {
      x1: 3.6, z1: 9.8, x2: 6.15, z2: 9.8, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.05, tEnd: 0.38, headHeight: 2.15 }],
    },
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

const flatE: FlatDefinition = mirrorFlatX(flatB, {
  id: "E",
  name: "Flat No. E",
  orientation: "East-Central Wing",
  positionLabel: "Middle-Right Wing (Page 11)",
  glbPath: "/models/sampan-metro-square/flat-e.glb",
});

// ============================================================================
// FLAT A (Bottom-Left on Page 11) -> Mirrored to FLAT F (Bottom-Right)
// ============================================================================
const flatA: FlatDefinition = {
  id: "A",
  name: "Flat No. A",
  netAreaSqFt: 1100,
  grossAreaSqFt: 1300,
  orientation: "South-West Corner",
  positionLabel: "Lower-Left Wing (Page 11)",
  widthM: W,
  depthM: D,
  ceilingHeightM: H,
  glbPath: "/models/sampan-metro-square/flat-a.glb",
  entryPoint: [8.4, 2.2],
  rooms: [
    {
      id: "dining-living",
      label: "Dining Cum Drawing",
      shortLabel: "Living & Dining",
      kind: "living",
      x: 3.4,
      z: 1.65,
      w: 5.44,
      d: 6.1,
      cameraPos: [7.8, 5.4, 8.8],
      target: [6.0, 0.7, 4.7],
      walkPos: [6.0, 1.62, 5.0],
      description: "Bright central living and dining hall connecting directly from the main lobby entrance.",
    },
    {
      id: "ver-north",
      label: "Courtyard Veranda",
      shortLabel: "Veranda 1",
      kind: "veranda",
      x: 3.4,
      z: 0,
      w: 2.05,
      d: 1.65,
      cameraPos: [5.8, 4.0, 3.6],
      target: [4.4, 0.5, 0.82],
      walkPos: [4.4, 1.62, 0.9],
      description: "Upper veranda facing the landscaped building void.",
    },
    {
      id: "bed-1",
      label: "Bedroom 1",
      shortLabel: "Bed 1",
      kind: "bedroom",
      x: 0,
      z: 0,
      w: 3.4,
      d: 3.6,
      cameraPos: [4.4, 4.4, 4.6],
      target: [1.7, 0.6, 1.8],
      walkPos: [1.8, 1.62, 2.2],
      description: "North-West bedroom with wide North window and full-height wardrobe.",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      shortLabel: "Kitchen",
      kind: "kitchen",
      x: 0,
      z: 3.6,
      w: 2.75,
      d: 2.05,
      cameraPos: [4.5, 4.0, 5.3],
      target: [1.35, 0.7, 4.6],
      walkPos: [1.7, 1.62, 4.6],
      description: "Contemporary fitted kitchen with dedicated outer window and dining pass-through.",
    },
    {
      id: "bath-1",
      label: "Common Bath",
      shortLabel: "Bath 1",
      kind: "bath",
      x: 0,
      z: 5.65,
      w: 2.75,
      d: 1.9,
      cameraPos: [4.5, 3.8, 7.5],
      target: [1.35, 0.6, 6.6],
      walkPos: [1.7, 1.62, 6.6],
      description: "Central family bathroom with shower enclosure and vanity.",
    },
    {
      id: "bed-2",
      label: "Bedroom 2",
      shortLabel: "Bed 2",
      kind: "bedroom",
      x: 0,
      z: 7.55,
      w: 3.5,
      d: 4.03,
      cameraPos: [4.6, 4.6, 12.2],
      target: [1.75, 0.6, 9.6],
      walkPos: [1.8, 1.62, 9.5],
      description: "South-West corner bedroom with South window and wardrobe.",
    },
    {
      id: "bath-2",
      label: "Attached Bath",
      shortLabel: "Bath 2",
      kind: "bath",
      x: 3.5,
      z: 8.85,
      w: 1.75,
      d: 2.73,
      cameraPos: [5.0, 3.8, 12.5],
      target: [4.38, 0.6, 10.2],
      walkPos: [4.38, 1.62, 10.1],
      description: "En-suite bathroom serving the South-East master bedroom.",
    },
    {
      id: "bed-3",
      label: "Master Bedroom",
      shortLabel: "Bed 3",
      kind: "bedroom",
      x: 5.25,
      z: 7.75,
      w: 3.59,
      d: 3.83,
      cameraPos: [8.6, 4.6, 12.4],
      target: [7.0, 0.6, 9.7],
      walkPos: [7.0, 1.62, 9.5],
      description: "South-facing master suite with projecting private veranda and attached bath.",
    },
    {
      id: "ver-south",
      label: "East Veranda",
      shortLabel: "Veranda 2",
      kind: "veranda",
      x: 8.84,
      z: 7.95,
      w: 1.2,
      d: 2.2,
      cameraPos: [11.4, 4.4, 11.4],
      target: [9.4, 0.5, 9.05],
      walkPos: [9.4, 1.62, 9.05],
      description: "Cantilevered veranda projecting from the master bedroom into the green void.",
    },
  ],
  walls: [
    // Perimeter
    {
      x1: 0, z1: 0, x2: 5.45, z2: 0, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.14, tEnd: 0.46, sillHeight: 0.75, headHeight: 2.25 },
        { type: "balcony", tStart: 0.63, tEnd: 0.98 },
      ],
    },
    { x1: 5.45, z1: 0, x2: 5.45, z2: 1.65, thickness: 0.2, exterior: true },
    { x1: 5.45, z1: 1.65, x2: 8.84, z2: 1.65, thickness: 0.2, exterior: true },
    {
      x1: 8.84, z1: 1.65, x2: 8.84, z2: 11.58, thickness: 0.2, exterior: true,
      openings: [
        { type: "door", tStart: 0.02, tEnd: 0.11, headHeight: 2.15, swing: -1 }, // Main entrance inward
        { type: "door", tStart: 0.66, tEnd: 0.76, headHeight: 2.15, swing: -1 }, // Veranda 2 door inward
      ],
    },
    {
      x1: 8.84, z1: 11.58, x2: 0, z2: 11.58, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.68, tEnd: 0.88, sillHeight: 0.75, headHeight: 2.25 },
      ],
    },
    {
      x1: 0, z1: 11.58, x2: 0, z2: 0, thickness: 0.2, exterior: true,
      openings: [
        { type: "window", tStart: 0.38, tEnd: 0.46, sillHeight: 1.35, headHeight: 2.25 },
      ],
    },
    // Cantilevered Veranda 2 railings (x: 8.84..10.04, z: 7.95..10.15)
    {
      x1: 8.84, z1: 7.95, x2: 10.04, z2: 7.95, thickness: 0.14, exterior: true,
      openings: [{ type: "balcony", tStart: 0.02, tEnd: 0.98 }],
    },
    {
      x1: 10.04, z1: 7.95, x2: 10.04, z2: 10.15, thickness: 0.14, exterior: true,
      openings: [{ type: "balcony", tStart: 0.02, tEnd: 0.98 }],
    },
    {
      x1: 10.04, z1: 10.15, x2: 8.84, z2: 10.15, thickness: 0.14, exterior: true,
      openings: [{ type: "balcony", tStart: 0.02, tEnd: 0.98 }],
    },
    // Interior partitions
    {
      x1: 0, z1: 3.6, x2: 3.4, z2: 3.6, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.78, tEnd: 0.98, headHeight: 2.15, swing: -1 }],
    },
    { x1: 3.4, z1: 0, x2: 3.4, z2: 3.6, thickness: 0.12 },
    {
      x1: 3.4, z1: 1.65, x2: 5.45, z2: 1.65, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.05, tEnd: 0.45, headHeight: 2.15 }],
    },
    {
      x1: 2.75, z1: 3.6, x2: 2.75, z2: 7.55, thickness: 0.12,
      openings: [
        { type: "arch", tStart: 0.15, tEnd: 0.42, headHeight: 2.2 },
        { type: "door", tStart: 0.68, tEnd: 0.9, headHeight: 2.1 },
      ],
    },
    { x1: 0, z1: 5.65, x2: 2.75, z2: 5.65, thickness: 0.12 },
    { x1: 0, z1: 7.55, x2: 2.75, z2: 7.55, thickness: 0.12 },
    {
      x1: 3.5, z1: 7.55, x2: 3.5, z2: 11.58, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.02, tEnd: 0.24, headHeight: 2.15, swing: -1 }],
    },
    { x1: 3.5, z1: 8.85, x2: 5.25, z2: 8.85, thickness: 0.12 },
    {
      x1: 5.25, z1: 8.85, x2: 5.25, z2: 11.58, thickness: 0.12,
      openings: [{ type: "door", tStart: 0.05, tEnd: 0.34, headHeight: 2.1, swing: -1 }],
    },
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
    { kind: "bed-double", x: 7.45, z: 9.6, w: 1.75, d: 2.0, rotY: -Math.PI / 2 },
    { kind: "wardrobe", x: 5.55, z: 10.7, w: 0.52, d: 1.4 },
    { kind: "rug", x: 6.65, z: 3.1, w: 3.1, d: 2.3 },
    { kind: "sofa-l", x: 6.65, z: 2.45, w: 2.5, d: 1.65 },
    { kind: "coffee-table", x: 6.65, z: 3.35, w: 0.95, d: 0.65 },
    { kind: "dining-set", x: 6.55, z: 6.1, w: 2.1, d: 1.4 },
  ],
};

const flatF: FlatDefinition = mirrorFlatX(flatA, {
  id: "F",
  name: "Flat No. F",
  orientation: "South-East Corner",
  positionLabel: "Lower-Right Wing (Page 11)",
  glbPath: "/models/sampan-metro-square/flat-f.glb",
});

export const FLATS_MAP: Record<FlatId, FlatDefinition> = {
  A: flatA,
  B: flatB,
  C: flatC,
  D: flatD,
  E: flatE,
  F: flatF,
};

export const FLAT_IDS: FlatId[] = ["A", "B", "C", "D", "E", "F"];
