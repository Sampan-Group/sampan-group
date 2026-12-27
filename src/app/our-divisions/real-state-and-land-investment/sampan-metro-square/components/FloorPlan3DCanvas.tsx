"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { FlatDefinition, RoomSpec } from "./floorPlanData";
import { APARTMENT_PALETTE } from "./materialPalette";

export type ViewMode = "orbit" | "walk";

export interface WalkInputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

interface FloorPlan3DCanvasProps {
  flat: FlatDefinition;
  selectedRoomId: string | null;
  onSelectRoom: (roomId: string | null) => void;
  viewMode: ViewMode;
  resetSignal: number;
  walkInputRef: React.MutableRefObject<WalkInputState>;
  showLabels: boolean;
}

const DEFAULT_CAM_POS: [number, number, number] = [14.8, 12.2, 18.2];

const FURNITURE_URLS = {
  sofa: "/models/sampan-metro-square/furniture/Sofa_01/Sofa_01_1k.gltf",
  armchair: "/models/sampan-metro-square/furniture/ArmChair_01/ArmChair_01_1k.gltf",
  coffeeTable: "/models/sampan-metro-square/furniture/coffee_table_round_01/coffee_table_round_01_1k.gltf",
  diningTable: "/models/sampan-metro-square/furniture/WoodenTable_01/WoodenTable_01_1k.gltf",
  diningChair: "/models/sampan-metro-square/furniture/WoodenChair_01/WoodenChair_01_1k.gltf",
  nightstand: "/models/sampan-metro-square/furniture/ClassicNightstand_01/ClassicNightstand_01_1k.gltf",
  console: "/models/sampan-metro-square/furniture/ClassicConsole_01/ClassicConsole_01_1k.gltf",
  plant: "/models/sampan-metro-square/furniture/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf",
} as const;

// ---------------------------------------------------------------------------
// Clean, Spotless Architectural Tile & Wood Grain Textures (No grunge/stains)
// ---------------------------------------------------------------------------
let cleanTexCache: {
  porcelainLiving: THREE.CanvasTexture;
  oakBedroom: THREE.CanvasTexture;
} | null = null;

function getCleanArchitecturalTextures() {
  if (cleanTexCache) return cleanTexCache;

  // 1. Satin beige porcelain tiles (#D6CFC3 with subtle grout)
  const pCanvas = document.createElement("canvas");
  pCanvas.width = 512;
  pCanvas.height = 512;
  const pCtx = pCanvas.getContext("2d")!;
  pCtx.fillStyle = APARTMENT_PALETTE.livingFloorHex;
  pCtx.fillRect(0, 0, 512, 512);
  pCtx.strokeStyle = APARTMENT_PALETTE.livingFloorGroutHex;
  pCtx.lineWidth = 3;
  for (const pos of [0, 256, 512]) {
    pCtx.beginPath();
    pCtx.moveTo(pos, 0);
    pCtx.lineTo(pos, 512);
    pCtx.stroke();
    pCtx.beginPath();
    pCtx.moveTo(0, pos);
    pCtx.lineTo(512, pos);
    pCtx.stroke();
  }
  const porcelainLiving = new THREE.CanvasTexture(pCanvas);
  porcelainLiving.wrapS = porcelainLiving.wrapT = THREE.RepeatWrapping;
  porcelainLiving.repeat.set(1.2, 1.2);
  porcelainLiving.colorSpace = THREE.SRGBColorSpace;
  porcelainLiving.anisotropy = 4;

  // 2. Light natural oak (#C5AD8B with subtle clean plank seams)
  const oCanvas = document.createElement("canvas");
  oCanvas.width = 512;
  oCanvas.height = 512;
  const oCtx = oCanvas.getContext("2d")!;
  oCtx.fillStyle = APARTMENT_PALETTE.bedroomFloorHex;
  oCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) {
    oCtx.fillStyle = y % 128 === 0 ? "rgba(255,250,242,0.06)" : "rgba(130,104,72,0.04)";
    oCtx.fillRect(0, y, 512, 62);
    oCtx.fillStyle = "rgba(120,96,66,0.14)";
    oCtx.fillRect(0, y + 62, 512, 2);
  }
  const oakBedroom = new THREE.CanvasTexture(oCanvas);
  oakBedroom.wrapS = oakBedroom.wrapT = THREE.RepeatWrapping;
  oakBedroom.repeat.set(1.4, 1.4);
  oakBedroom.colorSpace = THREE.SRGBColorSpace;
  oakBedroom.anisotropy = 4;

  cleanTexCache = { porcelainLiving, oakBedroom };
  return cleanTexCache;
}

/**
 * Loads a CC0 GLTF furniture model, strips weathered/grungy baked textures & harsh AO/normal maps,
 * and applies clean, brand-new contemporary finishes with exact specified HEX colours.
 */
function FittedFurnitureGLTF({
  url,
  position,
  targetHeight,
  rotationY = 0,
  primaryHex,
  roughness = 0.75,
  isPlant = false,
}: {
  url: string;
  position: [number, number, number];
  targetHeight: number;
  rotationY?: number;
  primaryHex: number;
  roughness?: number;
  isPlant?: boolean;
}) {
  const { scene } = useGLTF(url);

  const { cloned, scale, offset } = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const m = child as THREE.Mesh;
        m.castShadow = true;
        m.receiveShadow = true;

        const orig = m.material as THREE.MeshStandardMaterial;
        const matName = (orig?.name || m.name || "").toLowerCase();

        let colorHex = primaryHex;
        let matRough = roughness;
        let matMetal = 0.02;

        if (isPlant) {
          if (matName.includes("pot") || matName.includes("ceramic") || matName.includes("vase")) {
            colorHex = 0xd5cdbf; // Plant pots: #D5CDBF
            matRough = 0.75;
          } else {
            colorHex = 0x52734d; // Plant foliage: #52734D
            matRough = 0.72;
          }
        } else if (matName.includes("wood") || matName.includes("leg") || matName.includes("frame")) {
          colorHex = APARTMENT_PALETTE.woodenFurniture; // #B3926D
          matRough = 0.48;
        } else if (matName.includes("metal") || matName.includes("brass") || matName.includes("handle")) {
          colorHex = 0xb6b8b7; // Brushed steel
          matRough = 0.28;
          matMetal = 0.8;
        }

        // Replace weathered Poly Haven maps with clean, spotless PBR material
        m.material = new THREE.MeshStandardMaterial({
          color: colorHex,
          roughness: matRough,
          metalness: matMetal,
          envMapIntensity: 0.4,
        });
      }
    });

    const box = new THREE.Box3().setFromObject(copy);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const s = size.y > 0.001 ? targetHeight / size.y : 1;
    const off: [number, number, number] = [
      -center.x * s,
      -box.min.y * s,
      -center.z * s,
    ];
    return { cloned: copy, scale: s, offset: off };
  }, [scene, targetHeight, primaryHex, roughness, isPlant]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <primitive object={cloned} scale={scale} position={offset} />
    </group>
  );
}

/**
 * Places real CC0 GLTF furniture models strictly inside the apartment boundaries.
 */
function RealFurnitureLayer({ flat }: { flat: FlatDefinition }) {
  const clampX = (x: number, margin = 0.65) =>
    THREE.MathUtils.clamp(x, margin, flat.widthM - margin);
  const clampZ = (z: number, margin = 0.65) =>
    THREE.MathUtils.clamp(z, margin, flat.depthM - margin);

  const verandas = flat.rooms.filter((r) => r.kind === "veranda");

  return (
    <group>
      {verandas.map((v, vIdx) => {
        const px = v.x + v.w * 0.5;
        const pz = v.z + v.d * 0.5;
        return (
          <FittedFurnitureGLTF
            key={`ver-plant-${vIdx}`}
            url={FURNITURE_URLS.plant}
            position={[px, 0.02, pz]}
            targetHeight={0.44}
            primaryHex={0x52734d}
            isPlant
          />
        );
      })}
      {flat.furniture.map((item, idx) => {
        const rot = item.rotY ?? 0;

        if (item.kind === "sofa-l") {
          const armZ = rot > 1.5 || rot < -1.5 ? item.z - 0.95 : item.z + 0.85;
          return (
            <group key={`sofa-${idx}`}>
              <FittedFurnitureGLTF
                url={FURNITURE_URLS.sofa}
                position={[clampX(item.x, 1.0), 0.02, clampZ(item.z, 0.9)]}
                targetHeight={0.8}
                rotationY={rot}
                primaryHex={APARTMENT_PALETTE.sofaUpholstery}
                roughness={0.92}
              />
              <FittedFurnitureGLTF
                url={FURNITURE_URLS.armchair}
                position={[clampX(item.x - 1.05, 0.7), 0.02, clampZ(armZ, 0.7)]}
                targetHeight={0.78}
                rotationY={Math.PI * 0.5}
                primaryHex={0xe5ded2}
                roughness={0.92}
              />
              <FittedFurnitureGLTF
                url={FURNITURE_URLS.armchair}
                position={[clampX(item.x + 1.05, 0.7), 0.02, clampZ(armZ, 0.7)]}
                targetHeight={0.78}
                rotationY={-Math.PI * 0.5}
                primaryHex={0xe5ded2}
                roughness={0.92}
              />
            </group>
          );
        }

        if (item.kind === "coffee-table") {
          return (
            <FittedFurnitureGLTF
              key={`ct-${idx}`}
              url={FURNITURE_URLS.coffeeTable}
              position={[clampX(item.x), 0.02, clampZ(item.z)]}
              targetHeight={0.42}
              rotationY={rot}
              primaryHex={APARTMENT_PALETTE.woodenFurniture}
              roughness={0.48}
            />
          );
        }

        if (item.kind === "tv-console") {
          const isLeft = item.x < flat.widthM / 2;
          const cx = clampX(item.x + (isLeft ? 0.18 : -0.18), 0.55);
          return (
            <group key={`tv-${idx}`}>
              <FittedFurnitureGLTF
                url={FURNITURE_URLS.console}
                position={[cx, 0.02, clampZ(item.z, 1.1)]}
                targetHeight={0.74}
                rotationY={isLeft ? Math.PI / 2 : -Math.PI / 2}
                primaryHex={APARTMENT_PALETTE.woodenFurniture}
                roughness={0.48}
              />
              <FittedFurnitureGLTF
                url={FURNITURE_URLS.plant}
                position={[clampX(cx + (isLeft ? 0.32 : -0.32), 0.72), 0.02, clampZ(item.z + 1.15, 0.75)]}
                targetHeight={0.55}
                primaryHex={0x52734d}
                isPlant
              />
            </group>
          );
        }

        if (item.kind === "dining-set") {
          const dx = clampX(item.x, 1.0);
          const dz = clampZ(item.z, 1.0);
          const isRotated = Math.abs(rot) > 0.2;
          return (
            <group key={`din-${idx}`}>
              <FittedFurnitureGLTF
                url={FURNITURE_URLS.diningTable}
                position={[dx, 0.02, dz]}
                targetHeight={0.76}
                rotationY={rot}
                primaryHex={APARTMENT_PALETTE.woodenFurniture}
                roughness={0.46}
              />
              {[-0.55, 0, 0.55].map((offset) => (
                <React.Fragment key={offset}>
                  <FittedFurnitureGLTF
                    url={FURNITURE_URLS.diningChair}
                    position={[
                      dx + (isRotated ? -0.62 : offset),
                      0.02,
                      dz + (isRotated ? offset : -0.62),
                    ]}
                    targetHeight={0.85}
                    rotationY={isRotated ? Math.PI / 2 : 0}
                    primaryHex={0xd6c6b1}
                    roughness={0.85}
                  />
                  <FittedFurnitureGLTF
                    url={FURNITURE_URLS.diningChair}
                    position={[
                      dx + (isRotated ? 0.62 : offset),
                      0.02,
                      dz + (isRotated ? offset : 0.62),
                    ]}
                    targetHeight={0.85}
                    rotationY={isRotated ? -Math.PI / 2 : Math.PI}
                    primaryHex={0xd6c6b1}
                    roughness={0.85}
                  />
                </React.Fragment>
              ))}
            </group>
          );
        }

        if (item.kind === "bed-double") {
          const isRotated = Math.abs(rot) > 0.2;
          const nsOffset = 1.12;
          // When rotated +90deg headboard is at -X; when -90deg headboard is at +X
          const headXOffset = rot > 0 ? -0.78 : 0.78;
          const skipTopNightstand =
            isRotated && rot < -0.2 && (flat.id === "A" || flat.id === "F") && item.z > 8;
          const skipBottomNightstand =
            isRotated && rot < -0.2 && (flat.id === "C" || flat.id === "D") && item.z < 3;
          return (
            <group key={`ns-${idx}`}>
              {!skipTopNightstand && (
                <FittedFurnitureGLTF
                  url={FURNITURE_URLS.nightstand}
                  position={[
                    clampX(item.x + (isRotated ? headXOffset : -nsOffset), 0.35),
                    0.02,
                    clampZ(item.z + (isRotated ? -nsOffset : -0.75), 0.35),
                  ]}
                  targetHeight={0.55}
                  rotationY={rot}
                  primaryHex={APARTMENT_PALETTE.woodenFurniture}
                  roughness={0.48}
                />
              )}
              {!skipBottomNightstand && (
                <FittedFurnitureGLTF
                  url={FURNITURE_URLS.nightstand}
                  position={[
                    clampX(item.x + (isRotated ? headXOffset : nsOffset), 0.35),
                    0.02,
                    clampZ(item.z + (isRotated ? nsOffset : -0.75), 0.35),
                  ]}
                  targetHeight={0.55}
                  rotationY={rot}
                  primaryHex={APARTMENT_PALETTE.woodenFurniture}
                  roughness={0.48}
                />
              )}
            </group>
          );
        }

        if (item.kind === "veranda-planter") {
          return null;
        }

        return null;
      })}
    </group>
  );
}

/**
 * Loads the architectural shell GLB and applies exact HEX colours & finishes.
 */
function LoadedFlatShell({ flat }: { flat: FlatDefinition }) {
  const { scene } = useGLTF(flat.glbPath);

  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    const { porcelainLiving, oakBedroom } = getCleanArchitecturalTextures();

    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (!mat || !mat.isMeshStandardMaterial) return;

        const clean = mat.clone();
        clean.normalMap = null;
        clean.roughnessMap = null;
        clean.aoMap = null;
        clean.bumpMap = null;

        switch (clean.name) {
          case "mat_wall_ivory":
            clean.color.setHex(APARTMENT_PALETTE.interiorWalls);
            clean.roughness = 0.9;
            clean.metalness = 0;
            break;
          case "mat_wall_exterior":
            clean.color.setHex(0xe4e1db);
            clean.roughness = 0.9;
            clean.metalness = 0;
            break;
          case "mat_wall_cap":
            clean.color.setHex(0xffffff);
            clean.roughness = 0.85;
            clean.metalness = 0;
            break;
          case "mat_floor_marble":
            clean.map = porcelainLiving;
            clean.color.setHex(0xffffff);
            clean.roughness = 0.38;
            clean.metalness = 0.02;
            clean.envMapIntensity = 0.45;
            break;
          case "mat_floor_wood":
            clean.map = oakBedroom;
            clean.color.setHex(0xffffff);
            clean.roughness = 0.55;
            clean.metalness = 0;
            clean.envMapIntensity = 0.35;
            break;
          case "mat_floor_kitchen":
            clean.color.setHex(0xd7d4cc);
            clean.roughness = 0.65;
            clean.metalness = 0;
            break;
          case "mat_floor_bath":
            clean.color.setHex(0xd2cfc8);
            clean.roughness = 0.65;
            clean.metalness = 0;
            break;
          case "mat_floor_veranda":
            clean.color.setHex(0xc5c5be);
            clean.roughness = 0.72;
            clean.metalness = 0;
            break;
          case "mat_wood_oak":
            clean.color.setHex(APARTMENT_PALETTE.woodenFurniture);
            clean.roughness = 0.5;
            clean.metalness = 0.02;
            break;
          case "mat_wood_door":
          case "mat_wood_walnut":
            clean.color.setHex(APARTMENT_PALETTE.doors);
            clean.roughness = 0.46;
            clean.metalness = 0.02;
            break;
          case "mat_laminate_white":
            clean.color.setHex(0xe7e4dc);
            clean.roughness = 0.72;
            clean.metalness = 0;
            break;
          case "mat_quartz":
            clean.color.setHex(0xc9c5be);
            clean.roughness = 0.3;
            clean.metalness = 0.02;
            break;
          case "mat_fabric_beige":
            clean.color.setHex(0xe1d9cc);
            clean.roughness = 0.92;
            break;
          case "mat_fabric_taupe":
            clean.color.setHex(0xc9bcae);
            clean.roughness = 0.9;
            break;
          case "mat_fabric_ivory":
            clean.color.setHex(APARTMENT_PALETTE.bedding);
            clean.roughness = 0.9;
            break;
          case "mat_accent_green":
          case "mat_sage_green":
            clean.color.setHex(APARTMENT_PALETTE.accentCushions);
            clean.roughness = 0.88;
            break;
          case "mat_mullion":
            clean.color.setHex(APARTMENT_PALETTE.windowFrames);
            clean.roughness = 0.42;
            clean.metalness = 0.5;
            break;
          case "mat_glass":
            clean.color.setHex(0xdce8ed);
            clean.roughness = 0.14;
            clean.metalness = 0.05;
            clean.opacity = 0.58;
            break;
          case "mat_porcelain":
            clean.color.setHex(0xffffff);
            clean.roughness = 0.14;
            clean.metalness = 0.04;
            break;
          case "mat_chrome":
            clean.color.setHex(0xb6b8b7);
            clean.roughness = 0.25;
            clean.metalness = 0.85;
            break;
        }

        clean.needsUpdate = true;
        mesh.material = clean;
      }
    });

    return copy;
  }, [scene]);

  return <primitive object={cloned} />;
}

function RoomInteractiveOverlays({
  rooms,
  selectedRoomId,
  onSelectRoom,
  showLabels,
}: {
  rooms: RoomSpec[];
  selectedRoomId: string | null;
  onSelectRoom: (id: string) => void;
  showLabels: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group>
      {rooms.map((room) => {
        const isSelected = selectedRoomId === room.id;
        const isHovered = hoveredId === room.id;
        const cx = room.x + room.w / 2;
        const cz = room.z + room.d / 2;

        return (
          <group key={room.id}>
            <mesh
              position={[cx, 0.032, cz]}
              rotation={[-Math.PI / 2, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectRoom(room.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(room.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredId((prev) => (prev === room.id ? null : prev));
                document.body.style.cursor = "auto";
              }}
            >
              <planeGeometry args={[room.w - 0.14, room.d - 0.14]} />
              <meshBasicMaterial
                color="#006548"
                transparent
                opacity={isSelected ? 0.12 : isHovered ? 0.07 : 0}
                depthWrite={false}
              />
            </mesh>

            {showLabels && (
              <Html position={[cx, 0.65, cz]} center zIndexRange={[10, 0]}>
                <button
                  type="button"
                  onClick={() => onSelectRoom(room.id)}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide shadow-sm transition-colors ${
                    isSelected
                      ? "bg-[#006548] text-white ring-2 ring-white"
                      : "bg-white/95 text-[#16392C] hover:bg-[#006548] hover:text-white border border-[#16392C]/15"
                  }`}
                >
                  {room.shortLabel}
                </button>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function CameraRig({
  flat,
  selectedRoomId,
  viewMode,
  resetSignal,
  walkInputRef,
}: {
  flat: FlatDefinition;
  selectedRoomId: string | null;
  viewMode: ViewMode;
  resetSignal: number;
  walkInputRef: React.MutableRefObject<WalkInputState>;
}) {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const animRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...DEFAULT_CAM_POS),
    target: new THREE.Vector3(flat.widthM / 2, 0.4, flat.depthM / 2),
  });

  const yawRef = useRef(0);
  const pitchRef = useRef(-0.04);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const keysRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const selectedRoom = flat.rooms.find((r) => r.id === selectedRoomId);
    if (viewMode === "orbit") {
      if (selectedRoom) {
        const cx = selectedRoom.x + selectedRoom.w / 2;
        const cz = selectedRoom.z + selectedRoom.d / 2;
        animRef.current = {
          active: true,
          pos: new THREE.Vector3(cx + 4.4, 6.8, cz + 5.6),
          target: new THREE.Vector3(cx, 0.55, cz),
        };
      } else {
        animRef.current = {
          active: true,
          pos: new THREE.Vector3(...DEFAULT_CAM_POS),
          target: new THREE.Vector3(flat.widthM / 2, 0.4, flat.depthM / 2),
        };
      }
    } else {
      const fallbackRoom =
        selectedRoom ||
        flat.rooms.find((r) => r.kind === "living") ||
        flat.rooms[0];
      camera.position.set(...fallbackRoom.walkPos);
      yawRef.current = 0;
      pitchRef.current = -0.04;
      animRef.current.active = false;
    }
  }, [flat, selectedRoomId, viewMode, resetSignal, camera]);

  useEffect(() => {
    if (viewMode !== "walk") return;

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const dom = gl.domElement;
    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      yawRef.current -= dx * 0.0042;
      pitchRef.current = THREE.MathUtils.clamp(
        pitchRef.current - dy * 0.0032,
        -0.7,
        0.65
      );
    };
    const onPointerUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      keysRef.current = {};
    };
  }, [viewMode, gl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (viewMode === "orbit") {
      if (animRef.current.active && controlsRef.current) {
        const lerpAlpha = 1 - Math.exp(-5.0 * dt);
        camera.position.lerp(animRef.current.pos, lerpAlpha);
        controlsRef.current.target.lerp(animRef.current.target, lerpAlpha);
        controlsRef.current.update();

        if (
          camera.position.distanceTo(animRef.current.pos) < 0.04 &&
          controlsRef.current.target.distanceTo(animRef.current.target) < 0.04
        ) {
          animRef.current.active = false;
        }
      }
    } else {
      const euler = new THREE.Euler(pitchRef.current, yawRef.current, 0, "YXZ");
      camera.quaternion.setFromEuler(euler);

      const speed = 2.6 * dt;
      const forward =
        keysRef.current["KeyW"] ||
        keysRef.current["ArrowUp"] ||
        walkInputRef.current.forward;
      const backward =
        keysRef.current["KeyS"] ||
        keysRef.current["ArrowDown"] ||
        walkInputRef.current.backward;
      const left =
        keysRef.current["KeyA"] ||
        keysRef.current["ArrowLeft"] ||
        walkInputRef.current.left;
      const right =
        keysRef.current["KeyD"] ||
        keysRef.current["ArrowRight"] ||
        walkInputRef.current.right;

      const dir = new THREE.Vector3();
      if (forward) dir.z -= 1;
      if (backward) dir.z += 1;
      if (left) dir.x -= 1;
      if (right) dir.x += 1;

      if (dir.lengthSq() > 0) {
        dir.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), yawRef.current);
        const nextX = THREE.MathUtils.clamp(
          camera.position.x + dir.x * speed,
          0.45,
          flat.widthM - 0.45
        );
        const nextZ = THREE.MathUtils.clamp(
          camera.position.z + dir.z * speed,
          0.45,
          flat.depthM - 0.45
        );
        camera.position.set(nextX, 1.62, nextZ);
      }
    }
  });

  if (viewMode === "walk") return null;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={6.0}
      maxDistance={26}
      maxPolarAngle={Math.PI / 2 - 0.14}
      minPolarAngle={0.22}
      onStart={() => {
        animRef.current.active = false;
      }}
    />
  );
}

export default function FloorPlan3DCanvas({
  flat,
  selectedRoomId,
  onSelectRoom,
  viewMode,
  resetSignal,
  walkInputRef,
  showLabels,
}: FloorPlan3DCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: DEFAULT_CAM_POS, fov: 34, near: 0.1, far: 120 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      onPointerMissed={() => onSelectRoom(null)}
      className="h-full w-full touch-none"
    >
      <color attach="background" args={["#F3F4F1"]} />
      <fog attach="fog" args={["#F3F4F1", 34, 68]} />

      {/* Neutral daylight, balanced exposure, well-lit interior corners */}
      <ambientLight intensity={0.62} color="#FFFFFF" />
      <hemisphereLight args={["#FFFFFF", "#F2F0EB", 0.58]} />
      <directionalLight
        position={[14, 22, 12]}
        intensity={1.25}
        color="#FFFFFF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-12, 12, -10]} intensity={0.55} color="#FFFFFF" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[0, 12, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[20, 20, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[12, 5, 10]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[12, 8, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          position={[-12, 5, -10]}
          rotation={[0, Math.PI * 0.75, 0]}
          scale={[12, 8, 1]}
          color="#F8FAF9"
        />
      </Environment>

      <Suspense fallback={null}>
        <LoadedFlatShell flat={flat} />
        <RealFurnitureLayer flat={flat} />
        <RoomInteractiveOverlays
          rooms={flat.rooms}
          selectedRoomId={selectedRoomId}
          onSelectRoom={(id) => onSelectRoom(id)}
          showLabels={showLabels && viewMode === "orbit"}
        />
        <mesh
          position={[flat.widthM / 2, -0.221, flat.depthM / 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#F3F4F1" roughness={0.95} metalness={0} />
        </mesh>
        <ContactShadows
          position={[flat.widthM / 2, -0.218, flat.depthM / 2]}
          opacity={0.18}
          scale={24}
          blur={2.6}
          far={4.5}
          resolution={512}
          color="#4A463F"
        />
      </Suspense>

      <CameraRig
        flat={flat}
        selectedRoomId={selectedRoomId}
        viewMode={viewMode}
        resetSignal={resetSignal}
        walkInputRef={walkInputRef}
      />
    </Canvas>
  );
}
