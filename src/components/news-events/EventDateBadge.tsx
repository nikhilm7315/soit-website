import React from "react";
import { Calendar, Clock, Radio } from "lucide-react";
import { getEventDateParts, formatEventSchedule, isEventOngoing } from "./utils";

interface EventDateBadgeProps {
  start: string;
  end: string;
  variant?: "banner" | "compact";
  className?: string;
}

export default function EventDateBadge({
  start,
  end,
  variant = "compact",
  className = "",
}: EventDateBadgeProps) {
  const parts = getEventDateParts(start);
  const ongoing = isEventOngoing(start, end);
  const scheduleText = formatEventSchedule(start, end);

  if (variant === "banner") {
    return (
      <div
        className={`
          relative flex aspect-16/10 w-full flex-col justify-between
          overflow-hidden rounded-t-2xl border-b border-slate-800
          bg-linear-to-br from-slate-950 via-[#070060] to-[#0a0080] p-6
          text-white
          sm:aspect-video sm:p-7
          ${className}
        `}
      >
        {/* Top Institutional Accent Line */}
        <div className="bg-accent absolute inset-x-0 top-0 h-1.5" />

        {/* Subtle Geometric Ambient Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Top Badges Row */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="
            inline-flex items-center gap-1.5 rounded-full border
            border-slate-700/60 bg-slate-900/80 px-3 py-1 text-xs font-semibold
            text-slate-200 backdrop-blur-md
          ">
            <Calendar className="size-3.5 text-red-400" />
            <span>Campus Event</span>
          </div>

          {ongoing ? (
            <div className="
              inline-flex items-center gap-1.5 rounded-full border
              border-emerald-500/30 bg-emerald-950/80 px-3 py-1 text-xs
              font-semibold text-emerald-300 backdrop-blur-md
            ">
              <Radio className="size-3 animate-pulse text-emerald-400" />
              <span>Ongoing Now</span>
            </div>
          ) : (
            <div className="
              rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5
              text-[11px] font-medium text-slate-300
            ">
              {parts.dayOfWeek}
            </div>
          )}
        </div>

        {/* Center: Hero Date Display */}
        <div className="relative z-10 my-auto flex items-baseline gap-3.5">
          <span className="
            font-poppins text-5xl font-extrabold tracking-tight text-white
            sm:text-6xl
            md:text-7xl
          ">
            {parts.day}
          </span>
          <div className="flex flex-col">
            <span className="
              text-sm font-bold tracking-wider text-red-300 uppercase
              sm:text-base
            ">
              {parts.monthFull}
            </span>
            <span className="text-xs font-medium text-slate-300">
              {parts.year} • {parts.dayOfWeek}
            </span>
          </div>
        </div>

        {/* Bottom Time Pill */}
        <div className="
          relative z-10 inline-flex max-w-full items-center gap-2 text-xs
          font-medium text-slate-300
          sm:text-sm
        ">
          <Clock className="size-4 shrink-0 text-amber-400" />
          <span className="truncate">{scheduleText}</span>
        </div>
      </div>
    );
  }

  // Compact Variant for Supporting Cards
  return (
    <div
      className={`
        relative flex h-28 w-24 shrink-0 flex-col items-center justify-center
        overflow-hidden rounded-xl border border-slate-800 bg-linear-to-b
        from-slate-950 to-[#0a0080] text-white shadow-xs
        sm:h-32 sm:w-28
        ${className}
      `}
    >
      {/* Top Red Accent Strip */}
      <div className="bg-accent absolute inset-x-0 top-0 h-1" />

      {/* Month */}
      <span className="
        text-[11px] font-bold tracking-wider text-red-300 uppercase
      ">
        {parts.monthShort}
      </span>

      {/* Day */}
      <span className="
        font-poppins text-3xl font-extrabold tracking-tight text-white
        sm:text-4xl
      ">
        {parts.day}
      </span>

      {/* Day of Week & Year */}
      <span className="text-[10px] font-medium text-slate-300">
        {parts.dayOfWeek} &apos;{parts.year.slice(2)}
      </span>
    </div>
  );
}
