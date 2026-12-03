"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Box,
  Compass,
  LogOut,
  Map as MapIcon,
  Maximize2,
  MessageCircle,
  RotateCcw,
  RotateCw,
  Route,
  Search,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
  Layers,
  Move,
} from "lucide-react";
import type { PlotItem } from "@/components/ProjectMasterLayout";
import AureonCycles2DMap from "@/components/AureonCycles2DMap";
import AureonThreeScene from "@/components/AureonThreeScene";
import { COMPANY_INFO } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";
import { trackAureonEvent } from "@/lib/analytics";
import { buildMiniFootprintPoints, getAureonPlotPolygon } from "@/lib/aureonPlotPolygons";
import {
  getPlotStatusNote,
  normalizePlotStatus,
  PlotStatus,
  STATUS_COLORS,
  STATUS_LABEL,
} from "@/lib/aureonStatus";

interface ProjectLayout3DClientProps {
  projectName: string;
  masterLayoutImage: string;
  plots: PlotItem[];
  canEdit?: boolean;
  viewerName?: string | null;
}

type StudioMode = "cycles2d" | "webgl3d" | "brochure3d";

export default function ProjectLayout3DClient({
  projectName,
  masterLayoutImage,
  plots,
  canEdit = false,
  viewerName = null,
}: ProjectLayout3DClientProps) {
  const router = useRouter();
  const [studioMode, setStudioMode] = useState<StudioMode>("cycles2d");

  const [tiltX, setTiltX] = useState<number>(46);
  const [rotateZ, setRotateZ] = useState<number>(-14);
  const [zoom, setZoom] = useState<number>(1.05);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: -20 });

  const [phaseFilter, setPhaseFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [focusRequest, setFocusRequest] = useState<{
    phase: string;
    plotNumber: string;
    seq: number;
  } | null>(null);

  const [plotsState, setPlotsState] = useState<PlotItem[]>(plots);
  const [selectedPlot, setSelectedPlot] = useState<PlotItem | null>(null);
  const [hoveredPlot, setHoveredPlot] = useState<PlotItem | null>(null);
  const [savingPlot, setSavingPlot] = useState<boolean>(false);
  const [saveFeedback, setSaveFeedback] = useState<string>("");

  useEffect(() => {
    if (window.innerWidth < 640) {
      setZoom(0.45);
      setPan({ x: 0, y: -35 });
    }
  }, []);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
  }>({ active: false, startX: 0, startY: 0, origPanX: 0, origPanY: 0, moved: false });

  const interactivePlots = useMemo(
    () =>
      plotsState.filter(
        (p) =>
          typeof p.coordX === "number" &&
          typeof p.coordY === "number" &&
          typeof p.coordW === "number" &&
          typeof p.coordH === "number"
      ),
    [plotsState]
  );

  const statusCounts = useMemo(() => {
    const counts = { AVAILABLE: 0, BOOKED: 0, BLOCKED: 0, SOLD: 0 };
    for (const p of plotsState) {
      counts[normalizePlotStatus(p.availability)] += 1;
    }
    return counts;
  }, [plotsState]);

  const selectedPolygon = useMemo(() => {
    if (!selectedPlot) return null;
    const poly = getAureonPlotPolygon(selectedPlot.phase, selectedPlot.plotNumber);
    if (!poly || !poly.boundaryCoordsFt.length) return null;
    return {
      ...poly,
      svgPoints: buildMiniFootprintPoints(poly.boundaryCoordsFt),
    };
  }, [selectedPlot]);

  const applyPreset = (preset: "isometric" | "birdseye" | "topdown") => {
    if (preset === "isometric") {
      setTiltX(46);
      setRotateZ(-14);
      setZoom(1.05);
      setPan({ x: 0, y: -20 });
    } else if (preset === "birdseye") {
      setTiltX(30);
      setRotateZ(0);
      setZoom(1.1);
      setPan({ x: 0, y: -10 });
    } else {
      setTiltX(0);
      setRotateZ(0);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
  };

  const handleSelectPlot = (plot: PlotItem) => {
    setSelectedPlot(plot);
    setSaveFeedback("");
    trackAureonEvent("aureon_plot_select", {
      phase: plot.phase,
      plotNumber: plot.plotNumber,
      availability: normalizePlotStatus(plot.availability),
      viewMode: studioMode,
    });
  };

  const handleUpdatePlot = async (
    plot: PlotItem,
    patch: { availability?: string; facing?: string | null; roadWidthFt?: number | null }
  ) => {
    setSavingPlot(true);
    setSaveFeedback("");
    try {
      const res = await fetch("/api/projects/aureon-breeze", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plotUpdate: {
            id: plot.id,
            ...patch,
          },
        }),
      });
      const data = await res.json();
      if (res.ok && data.plot) {
        setPlotsState((prev) => prev.map((p) => (p.id === data.plot.id ? data.plot : p)));
        setSelectedPlot(data.plot);
        setSaveFeedback("Saved!");
        setTimeout(() => setSaveFeedback(""), 2000);
      } else {
        setSaveFeedback(data.error || "Update failed");
      }
    } catch {
      setSaveFeedback("Network error");
    } finally {
      setSavingPlot(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = searchQuery.trim().toUpperCase().replace(/^#/, "");
    if (!raw) return;
    const isExt = raw.startsWith("E");
    const stripped = raw.replace(/^EXT-?|^E/, "");

    const match =
      plotsState.find(
        (p) =>
          p.plotNumber.toLowerCase() === stripped.toLowerCase() &&
          (isExt
            ? p.phase === "AUREON BREEZE EXTENSION"
            : phaseFilter === "All" || p.phase === phaseFilter)
      ) || plotsState.find((p) => p.plotNumber.toLowerCase() === raw.toLowerCase());

    if (match) {
      handleSelectPlot(match);
      setFocusRequest((prev) => ({
        phase: match.phase,
        plotNumber: match.plotNumber,
        seq: (prev?.seq || 0) + 1,
      }));
      if (match.coordX != null && match.coordY != null) {
        const normX = (match.coordX + (match.coordW || 0) / 2) / 1728 - 0.5;
        const normY = (match.coordY + (match.coordH || 0) / 2) / 1224 - 0.5;
        setZoom((z) => Math.max(z, 1.35));
        setPan({ x: -normX * 700, y: -normY * 460 });
      }
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-plot-node='true']")) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragRef.current.moved = true;
    }
    setPan({
      x: dragRef.current.origPanX + dx,
      y: dragRef.current.origPanY + dy,
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    setZoom((prev) => Math.min(2.6, Math.max(0.35, Number((prev + delta).toFixed(2)))));
  };

  const handleViewerLogout = async () => {
    await fetch("/api/viewer/login", { method: "DELETE" });
    router.push("/viewer/login");
    router.refresh();
  };

  const selectedStatus = selectedPlot ? normalizePlotStatus(selectedPlot.availability) : "AVAILABLE";

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#0B0E14] text-white select-none">
      {/* Top Studio Bar */}
      <header className="z-30 bg-[#141821]/95 backdrop-blur-md border-b border-white/10 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-3">
          {canEdit ? (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Admin</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleViewerLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-xs font-bold text-red-200 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-1.5">
              <Box className="w-4 h-4 text-[#F9DB5C]" />
              <h1 className="text-sm sm:text-base font-black tracking-tight text-white">
                {projectName}{" "}
                <span className="text-[#F9DB5C]">
                  {canEdit ? "Admin Availability Studio" : "Availability Explorer"}
                </span>
              </h1>
              {!canEdit && viewerName && (
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-slate-300">
                  {viewerName} (Read-Only)
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400 hidden md:block">
              {canEdit
                ? "Click any plot across 2D Cycles Map or WebGL 3D Walkthrough to inspect or update live status"
                : "Read-only availability explorer • Switch between 2D Cycles Map & WebGL 3D Walkthrough"}
            </p>
          </div>
        </div>

        {/* Search, Phase & Studio Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Plot # (55, E12)..."
              className="w-32 sm:w-40 pl-8 pr-2.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#F9DB5C]"
            />
          </form>

          <div className="hidden xl:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-[11px] font-bold">
            {[
              { id: "All", label: `All (${plots.length})` },
              { id: "AUREON BREEZE", label: "Main (169)" },
              { id: "AUREON BREEZE EXTENSION", label: "Ext (89)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPhaseFilter(tab.id)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  phaseFilter === tab.id
                    ? "bg-[#F9DB5C] text-[#202020] font-black"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setStudioMode("cycles2d")}
              className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition ${
                studioMode === "cycles2d"
                  ? "bg-emerald-500 text-[#0B0E14] font-black"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <MapIcon className="w-3 h-3" />
              <span>2D Cycles</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioMode("webgl3d")}
              className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition ${
                studioMode === "webgl3d"
                  ? "bg-[#F9DB5C] text-[#202020] font-black"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Box className="w-3 h-3" />
              <span>3D WebGL</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioMode("brochure3d")}
              className={`px-2.5 py-1 rounded-lg transition ${
                studioMode === "brochure3d"
                  ? "bg-cyan-500 text-[#0B0E14] font-black"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Brochure
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Stage */}
      <div className="flex-1 relative overflow-hidden">
        {/* Top-Left Status & Category Filter Pills */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 max-w-[calc(100%-1.5rem)]">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#141821]/88 backdrop-blur-md border border-white/10 rounded-2xl p-1.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setStatusFilter("All")}
              className={`px-2.5 py-1 rounded-xl transition ${
                statusFilter === "All" ? "bg-white text-[#0B0E14] font-black" : "text-slate-300 hover:bg-white/10"
              }`}
            >
              All ({plotsState.length})
            </button>
            {(["AVAILABLE", "BOOKED", "BLOCKED", "SOLD"] as PlotStatus[]).map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(active ? "All" : st)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl transition ${
                    active ? "bg-white/20 text-white ring-1 ring-white/40" : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${STATUS_COLORS[st].dot}`} />
                  <span>
                    {STATUS_LABEL[st]} ({statusCounts[st]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex flex-wrap items-center gap-1 bg-[#141821]/85 backdrop-blur-md border border-white/10 rounded-xl p-1 text-[10px] font-bold w-fit">
            {["All", "Luxury", "Premium", "Classic"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-0.5 rounded-lg transition ${
                  categoryFilter === cat
                    ? "bg-cyan-500 text-[#0B0E14] font-black"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat === "All" ? "All Categories" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mode 1: Ray-Traced Cycles 2D SVG Polygon Availability Map */}
        {studioMode === "cycles2d" && (
          <AureonCycles2DMap
            plots={plotsState}
            selectedPlot={selectedPlot}
            onSelectPlot={handleSelectPlot}
            phaseFilter={phaseFilter}
            statusFilter={statusFilter}
            categoryFilter={categoryFilter}
            searchQuery={searchQuery}
          />
        )}

        {/* Mode 2: WebGL Three.js 3D Architectural Walkthrough */}
        {studioMode === "webgl3d" && (
          <AureonThreeScene
            plots={plotsState}
            selectedPlot={selectedPlot}
            onSelectPlot={handleSelectPlot}
            phaseFilter={phaseFilter}
            statusFilter={statusFilter}
            categoryFilter={categoryFilter}
            searchQuery={searchQuery}
            focusRequest={focusRequest}
            showAvailabilityColors={true}
          />
        )}

        {/* Mode 3: Classic Brochure CSS 3D Board */}
        {studioMode === "brochure3d" && (
          <div
            className="w-full h-full relative overflow-hidden cursor-grab active:cursor-grabbing flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, #1D2432 0%, #0E121A 55%, #07090D 100%)",
              perspective: "1700px",
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            onWheel={onWheel}
          >
            {hoveredPlot && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-4 py-1.5 rounded-full bg-[#141821]/95 border border-[#F9DB5C]/60 shadow-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap">
                <span className="text-[#F9DB5C] font-black">Plot #{hoveredPlot.plotNumber}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-200">
                  {hoveredPlot.phase === "AUREON BREEZE EXTENSION" ? "Extension" : "Main"}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-white">{hoveredPlot.areaSqFt} sq.ft</span>
                <span className="text-slate-400">•</span>
                <span
                  className={`px-2 py-0.5 rounded-md border text-[10px] font-black uppercase ${
                    STATUS_COLORS[normalizePlotStatus(hoveredPlot.availability)].badge
                  }`}
                >
                  {STATUS_LABEL[normalizePlotStatus(hoveredPlot.availability)]}
                </span>
              </div>
            )}

            <div
              className="relative shrink-0 transition-transform duration-150 ease-out"
              style={{
                width: "1152px",
                height: "816px",
                transformStyle: "preserve-3d",
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0px) scale(${zoom}) rotateX(${tiltX}deg) rotateZ(${rotateZ}deg)`,
              }}
            >
              <div
                className="absolute inset-0 rounded-xl bg-[#181D27] border-2 border-[#B78D42]/60"
                style={{
                  transform: "translateZ(-14px)",
                  boxShadow: "0 45px 95px rgba(0, 0, 0, 0.85)",
                }}
              />
              <div
                className="absolute inset-0 rounded-xl overflow-hidden border border-[#B78D42]/40 bg-white"
                style={{ transform: "translateZ(0px)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={masterLayoutImage}
                  alt="AUREON BREEZE Brochure Master Layout"
                  draggable={false}
                  className="w-full h-full object-fill block pointer-events-none"
                />
              </div>
              <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
                {interactivePlots.map((plot) => {
                  const status = normalizePlotStatus(plot.availability);
                  const palette = STATUS_COLORS[status];
                  const isSelected = selectedPlot?.id === plot.id;
                  const isHovered = hoveredPlot?.id === plot.id;
                  const isMatch =
                    (phaseFilter === "All" || plot.phase === phaseFilter) &&
                    (statusFilter === "All" || status === statusFilter) &&
                    (categoryFilter === "All" ||
                      (plot.category || "").toLowerCase() === categoryFilter.toLowerCase()) &&
                    (!searchQuery.trim() ||
                      plot.plotNumber.toLowerCase().includes(searchQuery.trim().toLowerCase()));

                  const zLift = !isMatch ? 1 : isSelected ? 22 : isHovered ? 14 : 6;
                  return (
                    <button
                      key={plot.id}
                      type="button"
                      data-plot-node="true"
                      onMouseEnter={() => setHoveredPlot(plot)}
                      onMouseLeave={() => setHoveredPlot((prev) => (prev?.id === plot.id ? null : prev))}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlot(plot);
                      }}
                      aria-label={`${plot.phase} Plot ${plot.plotNumber}, ${plot.areaSqFt} sq.ft, ${STATUS_LABEL[status]}`}
                      className="absolute cursor-pointer transition-transform duration-150 focus:outline-none"
                      style={{
                        left: `${(plot.coordX! / 1728) * 100}%`,
                        top: `${(plot.coordY! / 1224) * 100}%`,
                        width: `${(plot.coordW! / 1728) * 100}%`,
                        height: `${(plot.coordH! / 1224) * 100}%`,
                        transformStyle: "preserve-3d",
                        transform: `translateZ(${zLift}px)`,
                        opacity: isMatch ? 1 : 0.25,
                        backgroundColor: isSelected
                          ? "rgba(249, 219, 92, 0.48)"
                          : isHovered
                          ? palette.topHover
                          : palette.top,
                        border: isSelected ? "2px solid #F9DB5C" : `1px solid ${palette.border}`,
                        boxShadow: isSelected
                          ? "0 0 18px rgba(249, 219, 92, 0.85)"
                          : tiltX > 5
                          ? "2px 4px 6px rgba(0,0,0,0.35)"
                          : "none",
                      }}
                    >
                      {tiltX > 8 && isMatch && (
                        <span
                          className="absolute left-0 right-0 bottom-0 pointer-events-none"
                          style={{
                            height: `${zLift}px`,
                            backgroundColor: isSelected ? "#B78D42" : palette.wall,
                            transformOrigin: "bottom",
                            transform: "rotateX(-90deg)",
                          }}
                        />
                      )}
                      {tiltX > 8 && isMatch && (
                        <span
                          className="absolute top-0 bottom-0 right-0 pointer-events-none"
                          style={{
                            width: `${zLift}px`,
                            backgroundColor: isSelected ? "#8A6627" : palette.wall,
                            transformOrigin: "right",
                            transform: "rotateY(90deg)",
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="absolute bottom-3 left-3 z-20 bg-[#141821]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3 space-y-2.5 text-xs shadow-2xl w-64">
              <div className="flex items-center justify-between text-[11px] font-black text-slate-300 uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#F9DB5C]" />
                  Brochure Controls
                </span>
                <button
                  type="button"
                  onClick={() => applyPreset("isometric")}
                  className="text-[10px] text-[#F9DB5C] hover:underline font-bold"
                >
                  Reset
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1 text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => applyPreset("isometric")}
                  className="py-1 rounded bg-white/10 hover:bg-white/20"
                >
                  3D Iso
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("birdseye")}
                  className="py-1 rounded bg-white/10 hover:bg-white/20"
                >
                  Bird&apos;s Eye
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("topdown")}
                  className="py-1 rounded bg-white/10 hover:bg-white/20"
                >
                  2D Flat
                </button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>3D Tilt Angle</span>
                  <span className="text-white">{tiltX}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={62}
                  value={tiltX}
                  onChange={(e) => setTiltX(Number(e.target.value))}
                  aria-label="3D Tilt Angle"
                  className="w-full accent-[#F9DB5C] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between gap-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => setRotateZ((r) => r - 15)}
                  className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center gap-1 font-bold text-[11px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>-15°</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRotateZ((r) => r + 15)}
                  className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center gap-1 font-bold text-[11px]"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>+15°</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.35, Number((z - 0.2).toFixed(2))))}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.2).toFixed(2))))}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Move className="w-3 h-3 text-cyan-400" />
                <span>Drag to pan • {Math.round(zoom * 100)}% zoom</span>
              </div>
            </div>
          </div>
        )}

        {/* Right / Bottom Slide-Over Plot Details Drawer */}
        {selectedPlot && (
          <aside className="absolute right-3 bottom-3 sm:top-16 sm:bottom-auto z-30 w-[calc(100%-1.5rem)] sm:w-80 bg-[#141821]/95 backdrop-blur-lg border-2 border-[#B78D42] rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#F9DB5C] text-[#202020] font-black text-xs">
                    Plot #{selectedPlot.plotNumber}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-lg border font-black text-[11px] uppercase ${STATUS_COLORS[selectedStatus].badge}`}
                  >
                    {STATUS_LABEL[selectedStatus]}
                  </span>
                  {(selectedPlot.category || selectedPolygon?.category) && (
                    <span className="px-2 py-0.5 rounded-lg bg-cyan-500/20 text-[#22CDE1] border border-[#22CDE1]/40 font-bold text-[11px] inline-flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {selectedPlot.category || selectedPolygon?.category}
                    </span>
                  )}
                </div>
                <div className="text-[11px] font-bold text-slate-300">
                  {selectedPlot.phase}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {selectedPolygon?.svgPoints && (
                  <div
                    className="w-16 h-12 rounded-lg bg-white/95 border border-white/20 flex items-center justify-center p-1"
                    title="2D Plot Footprint"
                  >
                    <svg viewBox="0 0 100 70" className="w-full h-full">
                      <polygon
                        points={selectedPolygon.svgPoints}
                        fill="rgba(249, 219, 92, 0.35)"
                        stroke="#0f172a"
                        strokeWidth="2.2"
                      />
                    </svg>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedPlot(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300"
                  aria-label="Close plot details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                <span className="text-slate-400 flex items-center gap-1 text-[10px] font-bold">
                  <Maximize2 className="w-3 h-3 text-[#F9DB5C]" />
                  Plot Area
                </span>
                <div className="text-sm font-black text-[#F9DB5C] mt-0.5">
                  {selectedPlot.areaSqFt} sq.ft
                </div>
                <div className="text-[10px] text-slate-400">
                  {(selectedPlot.areaSqFt * 0.092903).toFixed(1)} m²
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                <span className="text-slate-400 text-[10px] font-bold block">Dimensions</span>
                <div className="text-xs font-bold text-white mt-0.5">
                  {selectedPlot.dimensions || selectedPolygon?.dimensions || "Verify with Advisor"}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                <span className="text-slate-400 flex items-center gap-1 text-[10px] font-bold">
                  <Compass className="w-3 h-3 text-cyan-400" />
                  Facing
                </span>
                <div className="text-xs font-bold text-white mt-0.5">
                  {selectedPlot.facing || "Verify with Advisor"}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                <span className="text-slate-400 flex items-center gap-1 text-[10px] font-bold">
                  <Route className="w-3 h-3 text-emerald-400" />
                  Road Width
                </span>
                <div className="text-xs font-bold text-white mt-0.5">
                  {selectedPlot.roadWidthFt ? `${selectedPlot.roadWidthFt} ft` : "Verify with Advisor"}
                </div>
              </div>
            </div>

            {canEdit ? (
              <div className="bg-white/5 border border-white/10 rounded-xl p-3 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#F9DB5C]">
                    Admin Plot Controls
                  </span>
                  {(savingPlot || saveFeedback) && (
                    <span className="text-[10px] font-bold text-emerald-400">
                      {savingPlot ? "Saving..." : saveFeedback}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-1">
                  {(["AVAILABLE", "BOOKED", "BLOCKED", "SOLD"] as PlotStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={savingPlot}
                      onClick={() => handleUpdatePlot(selectedPlot, { availability: st })}
                      className={`py-1.5 rounded-lg text-[10px] font-black uppercase border transition ${
                        selectedStatus === st
                          ? STATUS_COLORS[st].badge + " ring-1 ring-white/40"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {STATUS_LABEL[st]}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={selectedPlot.facing || ""}
                    disabled={savingPlot}
                    onChange={(e) =>
                      handleUpdatePlot(selectedPlot, { facing: e.target.value || null })
                    }
                    aria-label="Update plot facing"
                    className="px-2 py-1.5 rounded-lg bg-[#0E121A] border border-white/15 text-white text-[11px] font-bold"
                  >
                    <option value="">Facing: Unset</option>
                    <option value="North">North</option>
                    <option value="East">East</option>
                    <option value="South">South</option>
                    <option value="West">West</option>
                  </select>

                  <input
                    type="number"
                    key={`road-${selectedPlot.id}`}
                    defaultValue={selectedPlot.roadWidthFt ?? ""}
                    disabled={savingPlot}
                    placeholder="Road ft (e.g. 30)"
                    onBlur={(e) => {
                      const val = e.target.value ? parseInt(e.target.value, 10) : null;
                      if (val !== (selectedPlot.roadWidthFt ?? null)) {
                        handleUpdatePlot(selectedPlot, { roadWidthFt: val });
                      }
                    }}
                    aria-label="Update road width in feet"
                    className="px-2 py-1.5 rounded-lg bg-[#0E121A] border border-white/15 text-white text-[11px] font-bold"
                  />
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-slate-300 leading-relaxed bg-white/5 border border-white/10 rounded-xl p-3">
                {getPlotStatusNote(selectedStatus, selectedPlot.notes)}
              </p>
            )}

            <div className="grid grid-cols-1 gap-2">
              <a
                href={getWhatsAppUrl(
                  COMPANY_INFO.whatsapp,
                  `AUREON BREEZE • ${selectedPlot.phase} Plot #${selectedPlot.plotNumber} (${selectedPlot.areaSqFt} sq.ft) - Status: ${STATUS_LABEL[selectedStatus]}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Share Plot #{selectedPlot.plotNumber} on WhatsApp</span>
              </a>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
