export type PlotStatus = "AVAILABLE" | "BOOKED" | "BLOCKED" | "SOLD";

export const STATUS_LABEL: Record<PlotStatus, string> = {
  AVAILABLE: "Available",
  BOOKED: "Booked",
  BLOCKED: "Blocked",
  SOLD: "Sold",
};

export const STATUS_COLORS: Record<
  PlotStatus,
  {
    top: string;
    topHover: string;
    border: string;
    wall: string;
    badge: string;
    dot: string;
    hex2D: string;
    hex3D: number;
  }
> = {
  AVAILABLE: {
    top: "rgba(16, 185, 129, 0.20)",
    topHover: "rgba(16, 185, 129, 0.42)",
    border: "rgba(16, 185, 129, 0.85)",
    wall: "rgba(5, 150, 105, 0.75)",
    badge: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
    dot: "bg-emerald-400",
    hex2D: "rgba(16, 185, 129, 0.22)",
    hex3D: 0x3fa326,
  },
  BOOKED: {
    top: "rgba(245, 158, 11, 0.28)",
    topHover: "rgba(245, 158, 11, 0.48)",
    border: "rgba(245, 158, 11, 0.90)",
    wall: "rgba(217, 119, 6, 0.80)",
    badge: "bg-amber-500/20 text-amber-300 border-amber-400/50",
    dot: "bg-amber-400",
    hex2D: "rgba(245, 158, 11, 0.65)",
    hex3D: 0xd97706,
  },
  BLOCKED: {
    top: "rgba(100, 116, 139, 0.36)",
    topHover: "rgba(100, 116, 139, 0.56)",
    border: "rgba(148, 163, 184, 0.85)",
    wall: "rgba(71, 85, 105, 0.85)",
    badge: "bg-slate-500/30 text-slate-200 border-slate-400/50",
    dot: "bg-slate-400",
    hex2D: "rgba(100, 116, 139, 0.68)",
    hex3D: 0x64748b,
  },
  SOLD: {
    top: "rgba(239, 68, 68, 0.34)",
    topHover: "rgba(239, 68, 68, 0.52)",
    border: "rgba(248, 113, 113, 0.95)",
    wall: "rgba(185, 28, 28, 0.85)",
    badge: "bg-red-500/20 text-red-300 border-red-400/50",
    dot: "bg-red-400",
    hex2D: "rgba(220, 38, 38, 0.68)",
    hex3D: 0xdc2626,
  },
};

export function normalizePlotStatus(status?: string | null): PlotStatus {
  if (status === "BOOKED" || status === "RESERVED") return "BOOKED";
  if (status === "BLOCKED") return "BLOCKED";
  if (status === "SOLD") return "SOLD";
  return "AVAILABLE";
}

export function getPlotStatusNote(status: PlotStatus, notes?: string | null): string {
  if (notes) return notes;
  switch (status) {
    case "BOOKED":
      return "This plot is currently booked. Enquire to join the waitlist or explore adjacent available plots.";
    case "BLOCKED":
      return "This plot is temporarily blocked by management. Contact our advisor for release updates.";
    case "SOLD":
      return "This plot has been sold. Enquire for similar available plots in this phase.";
    default:
      return "This plot is available for booking. Enquire now for pricing, legal verification & site visit.";
  }
}
