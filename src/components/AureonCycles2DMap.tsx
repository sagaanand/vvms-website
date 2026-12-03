"use client";

import React, { useMemo, useRef, useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import type { PlotItem } from "@/components/ProjectMasterLayout";
import { buildCyclesSvgPath, getAureonPlotPolygon } from "@/lib/aureonPlotPolygons";
import { normalizePlotStatus, STATUS_COLORS, STATUS_LABEL } from "@/lib/aureonStatus";

interface AureonCycles2DMapProps {
  plots: PlotItem[];
  selectedPlot: PlotItem | null;
  onSelectPlot: (plot: PlotItem) => void;
  phaseFilter: string;
  statusFilter: string;
  categoryFilter: string;
  searchQuery: string;
}

export default function AureonCycles2DMap({
  plots,
  selectedPlot,
  onSelectPlot,
  phaseFilter,
  statusFilter,
  categoryFilter,
  searchQuery,
}: AureonCycles2DMapProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [hoveredPlot, setHoveredPlot] = useState<{
    plot: PlotItem;
    x: number;
    y: number;
  } | null>(null);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: 0,
  });

  const renderedPolygons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/^#/, "");
    return plots
      .map((plot) => {
        const poly = getAureonPlotPolygon(plot.phase, plot.plotNumber);
        if (!poly || !poly.boundaryCoordsFt.length) return null;
        const pathD = buildCyclesSvgPath(poly.boundaryCoordsFt);
        const status = normalizePlotStatus(plot.availability);
        const category = (plot.category || poly.category || "").toLowerCase();
        const isMatch =
          (phaseFilter === "All" || plot.phase === phaseFilter) &&
          (statusFilter === "All" || status === statusFilter) &&
          (categoryFilter === "All" || category === categoryFilter.toLowerCase()) &&
          (!q || plot.plotNumber.toLowerCase().includes(q));

        return {
          plot,
          poly,
          pathD,
          status,
          isMatch,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [plots, phaseFilter, statusFilter, categoryFilter, searchQuery]);

  const zoomAt = (factor: number, cx?: number, cy?: number) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    const anchorX = cx ?? (rect ? rect.width / 2 : 400);
    const anchorY = cy ?? (rect ? rect.height / 2 : 300);

    setScale((prev) => {
      const next = Math.min(6, Math.max(0.85, Number((prev * factor).toFixed(2))));
      const ratio = next / prev;
      setPan((p) => ({
        x: anchorX - (anchorX - p.x) * ratio,
        y: anchorY - (anchorY - p.y) * ratio,
      }));
      return next;
    });
  };

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
      moved: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current.moved = Math.hypot(dx, dy);
    setPan({
      x: dragRef.current.origX + dx,
      y: dragRef.current.origY + dy,
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    const cx = rect ? e.clientX - rect.left : undefined;
    const cy = rect ? e.clientY - rect.top : undefined;
    zoomAt(e.deltaY < 0 ? 1.12 : 0.89, cx, cy);
  };

  return (
    <div
      ref={viewportRef}
      className="relative w-full h-full overflow-hidden bg-[#2b3c23] cursor-grab active:cursor-grabbing select-none touch-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={() => {
        onPointerUp();
        setHoveredPlot(null);
      }}
      onWheel={onWheel}
    >
      <div
        className="w-full h-full origin-top-left transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
        }}
      >
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
        >
          <image
            href="/images/projects/aureon-breeze/top-down-cycles.png"
            x="0"
            y="0"
            width="1600"
            height="900"
          />
          <g>
            {renderedPolygons.map(({ plot, pathD, status, isMatch }) => {
              const isSelected = selectedPlot?.id === plot.id;
              const palette = STATUS_COLORS[status];
              return (
                <path
                  key={plot.id}
                  d={pathD}
                  data-plot-node="true"
                  fill={isSelected ? "rgba(249, 219, 92, 0.55)" : palette.hex2D}
                  stroke={isSelected ? "#F9DB5C" : "rgba(255,255,255,0.6)"}
                  strokeWidth={isSelected ? 2.6 : 0.85}
                  opacity={isMatch ? 1 : 0.22}
                  className="cursor-pointer transition-opacity duration-150 hover:stroke-[#F9DB5C] hover:stroke-[2]"
                  onPointerMove={(e) => {
                    if (e.pointerType === "touch") return;
                    const rect = viewportRef.current?.getBoundingClientRect();
                    if (!rect) return;
                    setHoveredPlot({
                      plot,
                      x: Math.min(rect.width - 235, Math.max(12, e.clientX - rect.left + 14)),
                      y: Math.min(rect.height - 120, Math.max(12, e.clientY - rect.top + 14)),
                    });
                  }}
                  onPointerLeave={() =>
                    setHoveredPlot((prev) => (prev?.plot.id === plot.id ? null : prev))
                  }
                  onPointerUp={(e) => {
                    e.stopPropagation();
                    onPointerUp();
                    if (dragRef.current.moved > 8) return;
                    onSelectPlot(plot);
                  }}
                />
              );
            })}
          </g>
        </svg>
      </div>

      {/* Hover Tooltip */}
      {hoveredPlot && (
        <div
          className="absolute z-20 pointer-events-none w-56 bg-[#141821]/95 backdrop-blur-md border border-[#B78D42]/60 rounded-xl p-2.5 shadow-2xl text-[11px] space-y-1"
          style={{ left: hoveredPlot.x, top: hoveredPlot.y }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-black text-[#F9DB5C]">
              Plot #{hoveredPlot.plot.plotNumber}
            </span>
            <span
              className={`px-2 py-0.5 rounded-md border text-[9px] font-black uppercase ${
                STATUS_COLORS[normalizePlotStatus(hoveredPlot.plot.availability)].badge
              }`}
            >
              {STATUS_LABEL[normalizePlotStatus(hoveredPlot.plot.availability)]}
            </span>
          </div>
          <div className="text-slate-300 font-semibold">
            {hoveredPlot.plot.phase === "AUREON BREEZE EXTENSION" ? "Extension Phase" : "Main Phase"}
            {hoveredPlot.plot.category ? ` • ${hoveredPlot.plot.category}` : ""}
          </div>
          <div className="flex justify-between text-slate-200 pt-0.5">
            <span>{hoveredPlot.plot.areaSqFt} sq.ft</span>
            {hoveredPlot.plot.dimensions && (
              <span className="text-cyan-300 font-semibold">{hoveredPlot.plot.dimensions}</span>
            )}
          </div>
        </div>
      )}

      {/* Floating Zoom Toolbar */}
      <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 bg-[#141821]/90 backdrop-blur-md border border-white/15 rounded-xl p-1.5 text-xs shadow-xl">
        <button
          type="button"
          onClick={() => zoomAt(1.25)}
          aria-label="Zoom in 2D map"
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <span className="px-2 font-black text-slate-200 text-[11px]">
          {Math.round(scale * 100)}%
        </span>
        <button
          type="button"
          onClick={() => zoomAt(0.8)}
          aria-label="Zoom out 2D map"
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Reset 2D map view"
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F9DB5C] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
