"use client";

import React from "react";
import type { FlatDefinition, FlatId } from "./floorPlanData";

interface FloorPlan2DBlueprintProps {
  flat: FlatDefinition;
  selectedRoomId: string | null;
  onSelectRoom: (roomId: string) => void;
  onSelectFlat: (flatId: FlatId) => void;
}

const ROOM_FILL: Record<string, string> = {
  living: "#F4EFE6",
  bedroom: "#EBE3D5",
  kitchen: "#E4EAE6",
  bath: "#DCE5E2",
  veranda: "#DCE8DF",
};

export default function FloorPlan2DBlueprint({
  flat,
  selectedRoomId,
  onSelectRoom,
  onSelectFlat,
}: FloorPlan2DBlueprintProps) {
  const pad = 0.75;
  const minX = Math.min(0, ...flat.rooms.map((r) => r.x));
  const maxX = Math.max(flat.widthM, ...flat.rooms.map((r) => r.x + r.w));
  const minZ = Math.min(0, ...flat.rooms.map((r) => r.z));
  const maxZ = Math.max(flat.depthM, ...flat.rooms.map((r) => r.z + r.d));

  return (
    <div className="flex h-full w-full flex-col lg:flex-row items-center justify-center gap-6 bg-[#F8FAF8] p-4 sm:p-6 overflow-y-auto">
      {/* Main Interactive Unit Blueprint */}
      <div className="flex-1 flex items-center justify-center w-full h-full min-h-[340px]">
        <svg
          viewBox={`${minX - pad} ${minZ - pad} ${maxX - minX + pad * 2} ${maxZ - minZ + pad * 2}`}
          className="max-h-[470px] w-full max-w-[460px] drop-shadow-sm"
          role="img"
          aria-label={`${flat.name} 2D Architectural Floor Plan`}
        >
          {/* Interactive Room Zones */}
          {flat.rooms.map((room) => {
            const isSelected = selectedRoomId === room.id;
            return (
              <g
                key={room.id}
                onClick={() => onSelectRoom(room.id)}
                className="cursor-pointer group"
              >
                <rect
                  x={room.x}
                  y={room.z}
                  width={room.w}
                  height={room.d}
                  fill={isSelected ? "#CBE3D7" : ROOM_FILL[room.kind] || "#F4EFE6"}
                  stroke={isSelected ? "#006344" : "#8FA398"}
                  strokeWidth={isSelected ? 0.09 : 0.03}
                  className="transition-colors duration-200"
                />
                <text
                  x={room.x + room.w / 2}
                  y={room.z + room.d / 2 - 0.12}
                  textAnchor="middle"
                  fontSize="0.34"
                  fontWeight="600"
                  fill="#16392C"
                  className="pointer-events-none select-none"
                >
                  {room.shortLabel}
                </text>
                <text
                  x={room.x + room.w / 2}
                  y={room.z + room.d / 2 + 0.26}
                  textAnchor="middle"
                  fontSize="0.22"
                  fill="#4B665A"
                  className="pointer-events-none select-none"
                >
                  {Math.round(room.w * 3.281)}&apos; × {Math.round(room.d * 3.281)}&apos;
                </text>
              </g>
            );
          })}

          {/* Walls & Openings */}
          {flat.walls.map((w, idx) => {
            const dx = w.x2 - w.x1;
            const dz = w.z2 - w.z1;
            const len = Math.hypot(dx, dz);
            const openings = [...(w.openings || [])].sort((a, b) => a.tStart - b.tStart);

            if (openings.length === 0) {
              return (
                <line
                  key={idx}
                  x1={w.x1}
                  y1={w.z1}
                  x2={w.x2}
                  y2={w.z2}
                  stroke="#16392C"
                  strokeWidth={w.thickness}
                  strokeLinecap="square"
                />
              );
            }

            const segments: React.ReactNode[] = [];
            let cursor = 0;

            openings.forEach((op, oi) => {
              if (op.tStart > cursor) {
                segments.push(
                  <line
                    key={`s-${oi}`}
                    x1={w.x1 + dx * cursor}
                    y1={w.z1 + dz * cursor}
                    x2={w.x1 + dx * op.tStart}
                    y2={w.z1 + dz * op.tStart}
                    stroke="#16392C"
                    strokeWidth={w.thickness}
                    strokeLinecap="square"
                  />
                );
              }
              if (op.type === "balcony") {
                segments.push(
                  <line
                    key={`b-${oi}`}
                    x1={w.x1 + dx * op.tStart}
                    y1={w.z1 + dz * op.tStart}
                    x2={w.x1 + dx * op.tEnd}
                    y2={w.z1 + dz * op.tEnd}
                    stroke="#454A47"
                    strokeWidth={0.06}
                  />
                );
              } else if (op.type === "window") {
                segments.push(
                  <line
                    key={`w-${oi}`}
                    x1={w.x1 + dx * op.tStart}
                    y1={w.z1 + dz * op.tStart}
                    x2={w.x1 + dx * op.tEnd}
                    y2={w.z1 + dz * op.tEnd}
                    stroke="#006344"
                    strokeWidth={w.thickness * 0.75}
                    strokeDasharray="0.16 0.08"
                  />
                );
              } else {
                // Door / arch gap
                segments.push(
                  <line
                    key={`d-${oi}`}
                    x1={w.x1 + dx * op.tStart}
                    y1={w.z1 + dz * op.tStart}
                    x2={w.x1 + dx * op.tEnd}
                    y2={w.z1 + dz * op.tEnd}
                    stroke="#9CAFA5"
                    strokeWidth={0.04}
                    strokeDasharray="0.12 0.1"
                  />
                );
              }
              cursor = op.tEnd;
            });

            if (cursor < 1 && len > 0.01) {
              segments.push(
                <line
                  key="tail"
                  x1={w.x1 + dx * cursor}
                  y1={w.z1 + dz * cursor}
                  x2={w.x2}
                  y2={w.z2}
                  stroke="#16392C"
                  strokeWidth={w.thickness}
                  strokeLinecap="square"
                />
              );
            }

            return <g key={idx}>{segments}</g>;
          })}

          {/* Overall dimensions */}
          <text
            x={flat.widthM / 2}
            y={-0.32}
            textAnchor="middle"
            fontSize="0.28"
            fontWeight="600"
            fill="#16392C"
          >
            ≈ 29&apos;-0&quot; ({flat.widthM.toFixed(2)} m)
          </text>
          <text
            x={-0.36}
            y={flat.depthM / 2}
            textAnchor="middle"
            fontSize="0.28"
            fontWeight="600"
            fill="#16392C"
            transform={`rotate(-90 -0.36 ${flat.depthM / 2})`}
          >
            ≈ 38&apos;-0&quot; ({flat.depthM.toFixed(2)} m)
          </text>
        </svg>
      </div>

      {/* Mini 6-Unit Floor Plate Key (Page 11 Reference) */}
      <div className="w-full lg:w-[250px] shrink-0 rounded-xl border border-[#DCE5DF] bg-white p-4 text-[#16392C]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#006344] mb-2">
          Typical Floor Plate (Page 11)
        </p>
        <p className="text-xs text-[#4B665A] mb-3 leading-relaxed">
          6 Units per floor · 1,100 sq. ft. net (~1,300 sq. ft. with common spaces). Click a unit to switch:
        </p>
        <div className="grid grid-cols-3 gap-1.5 text-center text-xs font-medium">
          {(
            [
              ["C", "VOID", "D"],
              ["B", "LOBBY / LIFT", "E"],
              ["A", "VOID", "F"],
            ] as const
          ).map((row, rIdx) =>
            row.map((cell, cIdx) => {
              if (cell === "VOID" || cell === "LOBBY / LIFT") {
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="flex items-center justify-center rounded-md bg-[#EEF3EF] px-1 py-3 text-[9px] font-semibold uppercase tracking-wider text-[#5A7568]"
                  >
                    {cell}
                  </div>
                );
              }
              const isCurrent = flat.id === cell;
              return (
                <button
                  key={cell}
                  type="button"
                  onClick={() => onSelectFlat(cell)}
                  className={`rounded-md py-3 font-semibold transition-all border ${
                    isCurrent
                      ? "bg-[#006344] text-white border-[#006344] shadow-sm"
                      : "bg-[#F8FAF8] text-[#16392C] border-[#DCE5DF] hover:border-[#006344]"
                  }`}
                >
                  Flat {cell}
                </button>
              );
            })
          )}
        </div>
        <div className="mt-3 pt-3 border-t border-[#E6EDE8] flex items-center justify-between text-[11px] text-[#4B665A]">
          <span>Click any room to focus</span>
          <span className="font-semibold text-[#16392C]">10 ft Ceiling</span>
        </div>
      </div>
    </div>
  );
}
