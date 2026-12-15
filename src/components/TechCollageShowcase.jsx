import React from "react";

/**
 * Corporate technology showcase collage placeholder for GovAdv IT & Technology.
 * Displays structured interface frames representing software products, command dashboards,
 * and integrated systems solutions without using generic stock photography.
 */
export default function TechCollageShowcase({ variant = "showcase", className = "" }) {
  const isCardOverlay = variant === "card";

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#071731] text-white select-none ${isCardOverlay ? "p-3.5 sm:p-5 pb-28 sm:pb-32" : "p-3 sm:p-4"} ${className}`}
      aria-label="GovAdv IT & Technology Software Products & Systems Collage"
    >
      {/* Subtle architectural grid texture */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }}
      />

      <div className="relative z-10 grid grid-cols-12 grid-rows-6 gap-2.5 sm:gap-3 w-full h-full">
        {/* Panel 1: Main Software Interface Frame — Command & Analytics Platform */}
        <div className="col-span-7 row-span-6 rounded border border-white/15 bg-[#0A1F44] flex flex-col overflow-hidden shadow-md">
          {/* Window chrome */}
          <div className="px-3 py-2 border-b border-white/10 bg-[#050F22] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            </div>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-300 truncate">
              Command Dashboard UI
            </span>
          </div>

          {/* Interface body */}
          <div className="flex-1 p-2.5 sm:p-3.5 flex flex-col justify-between gap-2.5">
            {/* Top KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2">
              <div className="p-1.5 sm:p-2 rounded bg-[#071731] border border-white/10 min-w-0">
                <div className="h-1 w-8 bg-slate-500/60 rounded-xs mb-1.5" />
                <div className="font-mono text-[10px] sm:text-xs font-semibold text-white truncate">HELP OS</div>
              </div>
              <div className="p-1.5 sm:p-2 rounded bg-[#071731] border border-white/10 min-w-0">
                <div className="h-1 w-10 bg-slate-500/60 rounded-xs mb-1.5" />
                <div className="font-mono text-[10px] sm:text-xs font-semibold text-slate-200 truncate">99.98%</div>
              </div>
              <div className="hidden lg:block p-1.5 sm:p-2 rounded bg-[#071731] border border-[#C8102E]/40 min-w-0">
                <div className="h-1 w-7 bg-[#C8102E]/70 rounded-xs mb-1.5" />
                <div className="font-mono text-[10px] sm:text-xs font-semibold text-white truncate">ACTIVE</div>
              </div>
            </div>

            {/* Clean SVG telemetry curve frame */}
            <div className="flex-1 min-h-[56px] rounded bg-[#071731] border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[8px] sm:text-[9px] text-slate-400">
                <span>OPERATIONAL TELEMETRY</span>
                <span className="text-slate-300">REAL-TIME STREAM</span>
              </div>
              <svg viewBox="0 0 240 60" className="w-full h-11 overflow-visible" aria-hidden="true">
                <line x1="0" y1="45" x2="240" y2="45" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="0" y1="25" x2="240" y2="25" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <polyline
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  points="0,48 35,40 70,42 105,28 140,32 175,18 210,22 240,12"
                />
                <polyline
                  fill="none"
                  stroke="#C8102E"
                  strokeWidth="2"
                  points="0,52 38,44 76,34 114,36 152,20 190,24 240,9"
                />
              </svg>
            </div>

            {/* Compact module list rows */}
            <div className="space-y-1.5 hidden sm:block">
              {["Case & Incident Coordination", "Encrypted Information Bus"].map((label) => (
                <div
                  key={label}
                  className="px-2.5 py-1.5 rounded bg-[#071731]/80 border border-white/10 flex items-center justify-between gap-2 text-[9px] font-mono text-slate-300"
                >
                  <span className="truncate">{label}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 2: Top-Right — Web Application & Enterprise Portal UI */}
        <div className="col-span-5 row-span-3 rounded border border-white/15 bg-[#0A1F44] flex flex-col overflow-hidden shadow-md">
          <div className="px-2.5 py-1.5 border-b border-white/10 bg-[#050F22] flex items-center justify-between gap-2">
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-300 truncate">
              Enterprise Portal
            </span>
            <span className="font-mono text-[8px] text-[#C8102E] font-semibold">WEB UI</span>
          </div>
          <div className="flex-1 p-2.5 grid grid-cols-12 gap-2">
            <div className="col-span-4 rounded bg-[#071731] border border-white/10 p-1.5 flex flex-col gap-1.5">
              <div className="h-1.5 w-full bg-white/25 rounded-xs" />
              <div className="h-1.5 w-4/5 bg-white/15 rounded-xs" />
              <div className="h-1.5 w-3/4 bg-white/15 rounded-xs" />
            </div>
            <div className="col-span-8 rounded bg-[#071731] border border-white/10 p-1.5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-1">
                <div className="h-2 w-12 bg-white/30 rounded-xs" />
                <div className="h-2 w-6 bg-[#C8102E]/70 rounded-xs" />
              </div>
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <div className="h-5 rounded bg-[#0B1E3F] border border-white/10" />
                <div className="h-5 rounded bg-[#0B1E3F] border border-white/10" />
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: Bottom-Right — Systems Architecture & Hardware Integration Display */}
        <div className="col-span-5 row-span-3 rounded border border-white/15 bg-[#050F22] relative overflow-hidden shadow-md">
          <img
            src="/final-photos/brands/technology/TSAIT.jpeg"
            alt="GovAdv IT & Technology Operations System Integration Wall"
            loading="lazy"
            className="w-full h-full object-cover object-[22%_45%] opacity-85 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071731]/85 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 font-mono text-[8px] sm:text-[9px] text-slate-200 flex items-center justify-between gap-1 pointer-events-none">
            <span className="truncate">Systems Integration</span>
            <span className="text-slate-400 shrink-0">Mission-Critical</span>
          </div>
        </div>
      </div>
    </div>
  );
}
