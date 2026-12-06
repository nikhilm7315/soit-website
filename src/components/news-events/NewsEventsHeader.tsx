"use client";

import React from "react";
import { Newspaper, Calendar } from "lucide-react";
import type { NewsEventsHeaderProps } from "./types";

export default function NewsEventsHeader({
  activeTab,
  onTabChange,
  onTabKeyDown,
}: NewsEventsHeaderProps) {
  return (
    <div className="mb-10 text-center">
      {/* Institutional Category Tag / Subtle Accent */}
      <div className="
        mb-3 inline-flex items-center gap-1.5 rounded-full border border-red-100
        bg-red-50/80 px-3 py-1 text-[11px] font-semibold tracking-wider
        text-red-700 uppercase
      ">
        <span className="size-1.5 rounded-full bg-red-600" />
        Campus Pulse
      </div>

      {/* Main Section Heading */}
      <h2 className="
        text-primary mb-3 text-3xl font-bold tracking-tight
        md:text-4xl
      ">
        News & Events
      </h2>

      {/* Supporting Subtitle */}
      <p className="
        mx-auto max-w-2xl text-sm/relaxed text-gray-600
        md:text-base
      ">
        Stay updated with the latest departmental announcements, achievements,
        and upcoming student activities at SoIT, RGPV Bhopal.
      </p>

      {/* Decorative Brand Accent Line */}
      <div className="bg-accent mx-auto mt-4 h-1 w-16 rounded-full" />

      {/* WAI-ARIA Accessible Tab Switcher */}
      <div className="mt-8 flex justify-center">
        <div
          className="
            inline-flex rounded-xl border border-gray-200/90 bg-white p-1
            shadow-xs
          "
          role="tablist"
          aria-label="News and events view selector"
        >
          <button
            type="button"
            id="news-tab"
            role="tab"
            aria-controls="news-panel"
            aria-selected={activeTab === "news"}
            tabIndex={activeTab === "news" ? 0 : -1}
            onClick={() => onTabChange("news")}
            onKeyDown={onTabKeyDown}
            className={`
              inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs
              font-semibold transition-all duration-200
              focus-visible:ring-2 focus-visible:ring-red-500
              focus-visible:ring-offset-2 focus-visible:outline-none
              sm:text-sm
              ${
                activeTab === "news"
                  ? "bg-red-600 text-white shadow-sm"
                  : `
                    text-gray-700
                    hover:bg-gray-100/70 hover:text-gray-900
                  `
              }
            `}
          >
            <Newspaper className="size-4 shrink-0" />
            <span>Latest News</span>
          </button>

          <button
            type="button"
            id="events-tab"
            role="tab"
            aria-controls="events-panel"
            aria-selected={activeTab === "events"}
            tabIndex={activeTab === "events" ? 0 : -1}
            onClick={() => onTabChange("events")}
            onKeyDown={onTabKeyDown}
            className={`
              inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs
              font-semibold transition-all duration-200
              focus-visible:ring-2 focus-visible:ring-red-500
              focus-visible:ring-offset-2 focus-visible:outline-none
              sm:text-sm
              ${
                activeTab === "events"
                  ? "bg-red-600 text-white shadow-sm"
                  : `
                    text-gray-700
                    hover:bg-gray-100/70 hover:text-gray-900
                  `
              }
            `}
          >
            <Calendar className="size-4 shrink-0" />
            <span>Upcoming Events</span>
          </button>
        </div>
      </div>
    </div>
  );
}
