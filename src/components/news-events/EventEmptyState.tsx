import React from "react";
import Link from "next/link";
import { CalendarX, Calendar } from "lucide-react";

interface EventEmptyStateProps {
  message?: string;
  isError?: boolean;
}

export default function EventEmptyState({
  message = "No upcoming campus events have been announced yet. Please check back soon.",
  isError = false,
}: EventEmptyStateProps) {
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`
        flex flex-col items-center justify-center rounded-2xl border p-10
        text-center
        sm:p-14
        ${
          isError
            ? "border-red-200 bg-red-50/50 text-red-900"
            : "border-slate-200/90 bg-white text-slate-700 shadow-xs"
        }
      `}
    >
      <div
        className={`
          mb-4 flex size-14 items-center justify-center rounded-2xl
          ${isError ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"}
        `}
      >
        {isError ? (
          <CalendarX className="size-7" />
        ) : (
          <Calendar className="text-primary size-7" />
        )}
      </div>

      <h3 className="
        mb-2 text-lg font-bold text-gray-900
        sm:text-xl
      ">
        {isError ? "Temporarily Unavailable" : "No Upcoming Events"}
      </h3>

      <p className="max-w-md text-sm/relaxed text-gray-600">
        {message}
      </p>

      <div className="mt-6">
        <Link
          href="/calendars"
          className="
            bg-primary
            hover:bg-primary-light
            focus-visible:ring-primary
            inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5
            text-xs font-semibold text-white shadow-xs transition-colors
            focus-visible:ring-2 focus-visible:ring-offset-2
            focus-visible:outline-none
            sm:text-sm
          "
        >
          <span>View Academic Calendar</span>
        </Link>
      </div>
    </div>
  );
}
