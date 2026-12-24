"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  FiMaximize2,
  FiMinimize2,
  FiRotateCcw,
  FiTag,
  FiArrowUp,
  FiArrowDown,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";
import { FLAT_IDS, FLATS_MAP, type FlatId } from "./floorPlanData";
import type { ViewMode, WalkInputState } from "./FloorPlan3DCanvas";
import FloorPlan2DBlueprint from "./FloorPlan2DBlueprint";

const PREVIEW_WEBP =
  "/images/our-divisions/sampan-metro-square/floor-plan-preview.webp";

const FloorPlan3DCanvas = dynamic(() => import("./FloorPlan3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="relative flex h-full w-full items-center justify-center bg-[#F3F4F1]">
      <img
        src={PREVIEW_WEBP}
        alt="Sampan Metro Square floor plan preview"
        className="h-full w-full object-contain opacity-85"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[2px]">
        <div className="rounded-full bg-[#006548] px-4 py-2 text-xs font-medium text-white shadow-sm">
          Loading interactive 3D apartment…
        </div>
      </div>
    </div>
  ),
});

export default function SampanMetroSquareFloorPlan3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewerContainerRef = useRef<HTMLDivElement>(null);

  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [selectedFlatId, setSelectedFlatId] = useState<FlatId>("A");
  const [displayMode, setDisplayMode] = useState<"3d" | "2d">("3d");
  const [viewMode, setViewMode] = useState<ViewMode>("orbit");
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const walkInputRef = useRef<WalkInputState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  const activeFlat = useMemo(() => FLATS_MAP[selectedFlatId], [selectedFlatId]);
  const activeRoom = useMemo(
    () => activeFlat.rooms.find((r) => r.id === selectedRoomId) || null,
    [activeFlat, selectedRoomId]
  );

  // Lazy-load 3D WebGL experience when section approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoad3D) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad3D]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = viewerContainerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked
    }
  }, []);

  const handleSelectFlat = useCallback((id: FlatId) => {
    setSelectedFlatId(id);
    setSelectedRoomId(null);
    setResetSignal((n) => n + 1);
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedRoomId(null);
    setViewMode("orbit");
    setDisplayMode("3d");
    setResetSignal((n) => n + 1);
  }, []);

  const handleRoomSelectFrom2D = useCallback((roomId: string) => {
    setSelectedRoomId(roomId);
    setDisplayMode("3d");
    setViewMode("orbit");
    setShouldLoad3D(true);
  }, []);

  const setWalkDir = (dir: keyof WalkInputState, active: boolean) => {
    walkInputRef.current[dir] = active;
  };

  const activePrimaryTab =
    displayMode === "2d" ? "2d" : viewMode === "walk" ? "walk" : "3d";

  return (
    <section
      ref={sectionRef}
      id="floor-plan-3d"
      className="scroll-mt-24 bg-white text-[#16392C] py-20 lg:py-24 border-b border-[#E2E8E3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Clean Header matching reference */}
        <div className="mb-6 space-y-2.5">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.15] tracking-tight text-[#006548]">
            Explore Your Future Home.
          </h2>
          <p className="text-sm sm:text-base text-[#425B50]">
            Experience the thoughtfully planned spaces of Sampan Metro Square.
          </p>
        </div>

        {/* Mode Buttons + Unit Switcher Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDisplayMode("3d");
                setViewMode("orbit");
                setShouldLoad3D(true);
              }}
              className={`rounded-md px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                activePrimaryTab === "3d"
                  ? "bg-[#006548] text-white border-[#006548]"
                  : "bg-[#F7F9F7] text-[#16392C] border-[#DCE5DF] hover:border-[#006548]"
              }`}
            >
              3D Floor Plan
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode("2d")}
              className={`rounded-md px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                activePrimaryTab === "2d"
                  ? "bg-[#006548] text-white border-[#006548]"
                  : "bg-[#F7F9F7] text-[#16392C] border-[#DCE5DF] hover:border-[#006548]"
              }`}
            >
              2D Floor Plan
            </button>
            <button
              type="button"
              onClick={() => {
                setDisplayMode("3d");
                setViewMode("walk");
                setShouldLoad3D(true);
              }}
              className={`rounded-md px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                activePrimaryTab === "walk"
                  ? "bg-[#006548] text-white border-[#006548]"
                  : "bg-[#F7F9F7] text-[#16392C] border-[#DCE5DF] hover:border-[#006548]"
              }`}
            >
              Walkthrough
            </button>
          </div>

          {/* Flat A-F Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-[#567063] mr-1">
              Unit:
            </span>
            {FLAT_IDS.map((id) => {
              const isSelected = selectedFlatId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectFlat(id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors border ${
                    isSelected
                      ? "bg-[#16392C] text-white border-[#16392C]"
                      : "bg-[#F7F9F7] text-[#16392C] border-[#DCE5DF] hover:border-[#006344]"
                  }`}
                >
                  Flat {id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Viewer Canvas */}
        <div
          ref={viewerContainerRef}
          className={`relative w-full overflow-hidden rounded-xl border border-[#DCE5DF] bg-[#F3F4F1] flex flex-col ${
            isFullscreen ? "h-screen rounded-none" : ""
          }`}
        >
          {/* Discreet top-right utility icons inside viewer */}
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
            {displayMode === "3d" && viewMode === "orbit" && (
              <button
                type="button"
                onClick={() => setShowLabels((s) => !s)}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors ${
                  showLabels
                    ? "bg-[#006344]/90 text-white"
                    : "bg-white/90 text-[#16392C] hover:bg-white"
                }`}
                title="Toggle room labels"
              >
                <FiTag className="text-xs" />
                <span className="hidden sm:inline">Labels</span>
              </button>
            )}
            {displayMode === "3d" && (
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1.5 text-xs font-medium text-[#16392C] backdrop-blur-sm hover:bg-white transition-colors"
                title="Reset camera view"
              >
                <FiRotateCcw className="text-xs" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1.5 text-xs font-medium text-[#16392C] backdrop-blur-sm hover:bg-white transition-colors"
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <FiMinimize2 className="text-xs" />
              ) : (
                <FiMaximize2 className="text-xs" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen ? "Exit" : "Fullscreen"}
              </span>
            </button>
          </div>

          {/* 3D / 2D Canvas */}
          <div
            className={`relative w-full ${
              isFullscreen ? "flex-1" : "h-[440px] sm:h-[540px] lg:h-[600px]"
            }`}
          >
            {displayMode === "2d" ? (
              <FloorPlan2DBlueprint
                flat={activeFlat}
                selectedRoomId={selectedRoomId}
                onSelectRoom={handleRoomSelectFrom2D}
                onSelectFlat={handleSelectFlat}
              />
            ) : shouldLoad3D ? (
              <FloorPlan3DCanvas
                flat={activeFlat}
                selectedRoomId={selectedRoomId}
                onSelectRoom={setSelectedRoomId}
                viewMode={viewMode}
                resetSignal={resetSignal}
                walkInputRef={walkInputRef}
                showLabels={showLabels}
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center bg-[#F3F4F1]">
                <img
                  src={PREVIEW_WEBP}
                  alt="Sampan Metro Square 3D Floor Plan Preview"
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setShouldLoad3D(true)}
                  className="absolute rounded-full bg-[#006548] px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#004D34] transition-colors"
                >
                  Launch Interactive 3D View
                </button>
              </div>
            )}

            {/* Selected Room Caption (bottom-left) */}
            {activeRoom && (
              <div className="absolute bottom-3 left-3 z-10 max-w-xs rounded-lg border border-[#DCE5DF] bg-white/95 p-3 text-xs shadow-md backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-semibold text-[#006344]">
                    {activeRoom.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedRoomId(null)}
                    className="text-[11px] text-[#567063] hover:text-[#16392C]"
                  >
                    Clear
                  </button>
                </div>
                <p className="text-[#425B50] leading-relaxed">
                  {activeRoom.description}
                </p>
              </div>
            )}

            {/* Walkthrough Controls (bottom-right in Walkthrough mode) */}
            {displayMode === "3d" && viewMode === "walk" && (
              <div className="absolute bottom-3 right-3 z-10 flex flex-col items-end gap-2">
                <div className="hidden md:block rounded-md bg-white/90 px-3 py-1.5 text-[11px] text-[#425B50] shadow-sm backdrop-blur-sm">
                  Drag to look · <span className="font-semibold text-[#16392C]">WASD / Arrows</span> to walk
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-white/95 p-1.5 shadow-md backdrop-blur-sm">
                  <div />
                  <button
                    type="button"
                    aria-label="Walk forward"
                    onPointerDown={() => setWalkDir("forward", true)}
                    onPointerUp={() => setWalkDir("forward", false)}
                    onPointerLeave={() => setWalkDir("forward", false)}
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F4F6F4] text-[#16392C] active:bg-[#006344] active:text-white"
                  >
                    <FiArrowUp />
                  </button>
                  <div />
                  <button
                    type="button"
                    aria-label="Walk left"
                    onPointerDown={() => setWalkDir("left", true)}
                    onPointerUp={() => setWalkDir("left", false)}
                    onPointerLeave={() => setWalkDir("left", false)}
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F4F6F4] text-[#16392C] active:bg-[#006344] active:text-white"
                  >
                    <FiArrowLeft />
                  </button>
                  <button
                    type="button"
                    aria-label="Walk backward"
                    onPointerDown={() => setWalkDir("backward", true)}
                    onPointerUp={() => setWalkDir("backward", false)}
                    onPointerLeave={() => setWalkDir("backward", false)}
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F4F6F4] text-[#16392C] active:bg-[#006344] active:text-white"
                  >
                    <FiArrowDown />
                  </button>
                  <button
                    type="button"
                    aria-label="Walk right"
                    onPointerDown={() => setWalkDir("right", true)}
                    onPointerUp={() => setWalkDir("right", false)}
                    onPointerLeave={() => setWalkDir("right", false)}
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F4F6F4] text-[#16392C] active:bg-[#006344] active:text-white"
                  >
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Room Focus Bar */}
          <div className="flex items-center gap-2 overflow-x-auto border-t border-[#DCE5DF] bg-white px-4 py-2.5">
            <button
              type="button"
              onClick={() => setSelectedRoomId(null)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
                selectedRoomId === null
                  ? "bg-[#16392C] text-white border-[#16392C]"
                  : "bg-[#F7F9F7] text-[#16392C] border-[#DCE5DF] hover:border-[#006344]"
              }`}
            >
              All Rooms
            </button>
            {activeFlat.rooms.map((room) => {
              const isSelected = selectedRoomId === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => {
                    setSelectedRoomId(room.id);
                    if (displayMode === "2d") {
                      setDisplayMode("3d");
                      setShouldLoad3D(true);
                    }
                  }}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
                    isSelected
                      ? "bg-[#006344] text-white border-[#006344]"
                      : "bg-[#F7F9F7] text-[#16392C] border-[#DCE5DF] hover:border-[#006344]"
                  }`}
                >
                  {room.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Conceptual layout preview caption matching reference */}
        <p className="mt-3 text-xs text-[#567063]">
          Conceptual layout preview — drag to rotate, scroll to zoom in the implemented viewer. ({activeFlat.name}, {activeFlat.netAreaSqFt.toLocaleString()} sq. ft. net / ~{activeFlat.grossAreaSqFt.toLocaleString()} sq. ft. with common spaces.)
        </p>
      </div>
    </section>
  );
}
