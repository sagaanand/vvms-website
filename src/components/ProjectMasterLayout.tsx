"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Box,
  FileCode2,
  Image as ImageIcon,
  Info,
  Maximize2,
  RotateCcw,
  Search,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import AureonThreeScene from "@/components/AureonThreeScene";
import { trackAureonEvent } from "@/lib/analytics";
import { buildMiniFootprintPoints, getAureonPlotPolygon } from "@/lib/aureonPlotPolygons";

export interface PlotItem {
  id: string;
  phase: string;
  plotNumber: string;
  areaSqFt: number;
  dimensions?: string | null;
  facing?: string | null;
  roadWidthFt?: number | null;
  category?: string | null;
  availability: string;
  notes?: string | null;
  coordX?: number | null;
  coordY?: number | null;
  coordW?: number | null;
  coordH?: number | null;
}

interface ProjectMasterLayoutProps {
  masterLayoutImage: string;
  plots?: PlotItem[];
  onEnquirePlot?: (plot: PlotItem) => void;
}

type PublicViewTab = "brochure" | "cad" | "tour3d";

export default function ProjectMasterLayout({
  masterLayoutImage,
  plots = [],
  onEnquirePlot,
}: ProjectMasterLayoutProps) {
  const [activeTab, setActiveTab] = useState<PublicViewTab>("brochure");
  const [zoom, setZoom] = useState<number>(1);
  const [selectedPlot, setSelectedPlot] = useState<PlotItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [focusRequest, setFocusRequest] = useState<{
    phase: string;
    plotNumber: string;
    seq: number;
  } | null>(null);

  const selectedPolygon = useMemo(() => {
    if (!selectedPlot) return null;
    const poly = getAureonPlotPolygon(selectedPlot.phase, selectedPlot.plotNumber);
    if (!poly || !poly.boundaryCoordsFt.length) return null;
    return {
      ...poly,
      svgPoints: buildMiniFootprintPoints(poly.boundaryCoordsFt),
    };
  }, [selectedPlot]);

  const handleZoom = (nextZoom: number) => {
    setZoom(nextZoom);
    trackAureonEvent("aureon_master_layout_view", { zoom: nextZoom });
  };

  const handlePlotJump = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = searchQuery.trim().toUpperCase().replace(/^#/, "");
    if (!raw) return;
    const isExt = raw.startsWith("E");
    const stripped = raw.replace(/^EXT-?|^E/, "");
    const match =
      plots.find(
        (p) =>
          p.plotNumber.toLowerCase() === stripped.toLowerCase() &&
          (isExt ? p.phase === "AUREON BREEZE EXTENSION" : p.phase === "AUREON BREEZE")
      ) || plots.find((p) => p.plotNumber.toLowerCase() === raw.toLowerCase());

    if (match) {
      setSelectedPlot(match);
      setFocusRequest((prev) => ({
        phase: match.phase,
        plotNumber: match.plotNumber,
        seq: (prev?.seq || 0) + 1,
      }));
    }
  };

  return (
    <div id="master-layout" className="scroll-mt-24">
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#B78D42]/40 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#B78D42] block">
              Master Layout &amp; Interactive 3D Tour
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#202020]">
              AUREON BREEZE &amp; AUREON BREEZE EXTENSION Layout
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("brochure");
                  setZoom(1);
                }}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition ${
                  activeTab === "brochure"
                    ? "bg-[#202020] text-[#F9DB5C] font-black"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Brochure Plan</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("cad");
                  setZoom(1);
                }}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition ${
                  activeTab === "cad"
                    ? "bg-[#202020] text-[#F9DB5C] font-black"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>2D CAD Vector</span>
              </button>
              {plots.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab("tour3d")}
                  className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition ${
                    activeTab === "tour3d"
                      ? "bg-[#202020] text-[#F9DB5C] font-black"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D Walkthrough</span>
                </button>
              )}
            </div>

            {(activeTab === "brochure" || activeTab === "cad") && (
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => handleZoom(Math.max(1, Number((zoom - 0.5).toFixed(1))))}
                  disabled={zoom <= 1}
                  className="p-2 rounded-lg bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  aria-label="Zoom out master layout"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2.5 text-slate-800 font-black">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => handleZoom(Math.min(2.5, Number((zoom + 0.5).toFixed(1))))}
                  disabled={zoom >= 2.5}
                  className="p-2 rounded-lg bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  aria-label="Zoom in master layout"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={() => handleZoom(1)}
                    className="p-2 rounded-lg bg-white text-slate-700 hover:bg-slate-50"
                    aria-label="Reset layout zoom"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Brochure Image View */}
        {activeTab === "brochure" && (
          <div className="overflow-auto rounded-2xl border border-slate-200 bg-slate-50 max-h-[680px]">
            <div
              className="relative transition-transform duration-200 origin-top-left"
              style={{ width: `${zoom * 100}%`, minWidth: "100%" }}
            >
              <Image
                src={masterLayoutImage}
                alt="AUREON BREEZE Master Layout Plan showing Plots 1 to 169 and Extension Plots 1 to 89"
                width={1728}
                height={1224}
                className="w-full h-auto block select-none"
              />
            </div>
          </div>
        )}

        {/* Crisp 2D CAD Vector SVG View */}
        {activeTab === "cad" && (
          <div className="overflow-auto rounded-2xl border border-slate-200 bg-white max-h-[680px]">
            <div
              className="relative transition-transform duration-200 origin-top-left"
              style={{ width: `${zoom * 100}%`, minWidth: "100%" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/projects/aureon-breeze/master-layout.svg"
                alt="AUREON BREEZE Precision 2D CAD Vector Master Plan"
                className="w-full h-auto block select-none"
              />
            </div>
          </div>
        )}

        {/* Public WebGL 3D Architectural Walkthrough (Showcase Mode — Availability Hidden) */}
        {activeTab === "tour3d" && plots.length > 0 && (
          <div className="relative h-[540px] sm:h-[620px] rounded-2xl overflow-hidden border border-[#B78D42]/40 bg-[#0B0E14]">
            <form
              onSubmit={handlePlotJump}
              className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-[#141821]/90 backdrop-blur-md border border-white/15 rounded-xl p-1"
            >
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find Plot # (e.g. 55, E12)"
                  className="w-40 sm:w-48 pl-8 pr-2.5 py-1.5 rounded-lg bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-2.5 py-1.5 rounded-lg bg-[#F9DB5C] text-[#202020] text-[11px] font-black"
              >
                Locate
              </button>
            </form>

            <AureonThreeScene
              plots={plots}
              selectedPlot={selectedPlot}
              onSelectPlot={(plot) => {
                setSelectedPlot(plot);
                trackAureonEvent("aureon_plot_select", {
                  phase: plot.phase,
                  plotNumber: plot.plotNumber,
                  viewMode: "public_webgl3d",
                });
              }}
              searchQuery={searchQuery}
              focusRequest={focusRequest}
              showAvailabilityColors={false}
            />

            {selectedPlot && (
              <aside className="absolute right-3 bottom-3 sm:top-3 sm:bottom-auto z-30 w-[calc(100%-1.5rem)] sm:w-72 bg-[#141821]/95 backdrop-blur-lg border border-[#B78D42] rounded-2xl p-4 text-white shadow-2xl space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-[#F9DB5C] text-[#202020] font-black text-xs">
                        Plot #{selectedPlot.plotNumber}
                      </span>
                      {(selectedPlot.category || selectedPolygon?.category) && (
                        <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-[#22CDE1] border border-[#22CDE1]/40 font-bold text-[10px] inline-flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {selectedPlot.category || selectedPolygon?.category}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-300 font-semibold mt-1">
                      {selectedPlot.phase}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlot(null)}
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300"
                    aria-label="Close plot card"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                      <Maximize2 className="w-3 h-3 text-[#F9DB5C]" />
                      <span>Area &amp; Dimensions</span>
                    </div>
                    <div className="font-black text-[#F9DB5C]">
                      {selectedPlot.areaSqFt} sq.ft
                    </div>
                    <div className="text-[11px] text-slate-200 font-semibold">
                      {selectedPlot.dimensions || selectedPolygon?.dimensions || "Per brochure schedule"}
                    </div>
                  </div>
                  {selectedPolygon?.svgPoints && (
                    <div className="w-16 h-12 rounded-lg bg-white p-1 shrink-0">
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
                </div>

                {onEnquirePlot && (
                  <button
                    type="button"
                    onClick={() => onEnquirePlot(selectedPlot)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs uppercase tracking-wider"
                  >
                    Enquire About Plot #{selectedPlot.plotNumber}
                  </button>
                )}
              </aside>
            )}
          </div>
        )}

        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-cyan-600 flex-shrink-0" />
          <span>
            {activeTab === "tour3d"
              ? "Interactive 3D architectural walkthrough reconstructed from brochure geometry. Orbit, walk the roads (WASD), adjust sunlight, or click any plot to inspect exact dimensions and enquire."
              : "Master layout shown with brochure plan & CAD vector reconstruction. Use tabs and zoom controls above to inspect plot numbers, dimensions, and road widths."}
          </span>
        </p>
      </div>
    </div>
  );
}
