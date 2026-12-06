import React from "react";
import { MapPin, Clock, ExternalLink } from "lucide-react";
import EventDateBadge from "./EventDateBadge";
import { formatEventSchedule, isValidRegistrationUrl } from "./utils";
import type { SupportingEventCardProps } from "./types";

export default function SupportingEventCard({ event }: SupportingEventCardProps) {
  const hasValidRegistration = isValidRegistrationUrl(event.registrationUrl);
  const scheduleText = formatEventSchedule(event.start, event.end);

  return (
    <article
      className="
        group flex h-full flex-col overflow-hidden rounded-2xl border
        border-slate-200/90 bg-white p-4 shadow-xs transition-all duration-300
        hover:border-slate-300 hover:shadow-md
        sm:flex-row sm:items-center sm:gap-5 sm:p-5
      "
    >
      {/* Compact Date Block */}
      <EventDateBadge start={event.start} end={event.end} variant="compact" />

      {/* Event Details */}
      <div className="
        mt-3.5 flex flex-1 flex-col justify-center
        sm:mt-0
      ">
        {/* Time Meta */}
        <div className="
          mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold
          text-slate-500
        ">
          <Clock className="size-3 text-red-600" />
          <span className="truncate">{scheduleText}</span>
        </div>

        {/* Title */}
        <h3 className="
          group-hover:text-primary
          mb-1.5 line-clamp-2 text-base font-bold tracking-tight text-gray-900
          transition-colors
        ">
          {event.title}
        </h3>

        {/* Venue */}
        <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-600">
          <MapPin className="size-3 shrink-0 text-slate-400" />
          <span className="line-clamp-1" title={event.location}>
            {event.location}
          </span>
        </div>

        {/* Short Description */}
        <p className="line-clamp-2 text-xs/relaxed text-gray-600">
          {event.description}
        </p>

        {/* Optional Registration Link */}
        {hasValidRegistration && (
          <div className="mt-2.5">
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-accent
                hover:text-accent-dark
                focus-visible:ring-accent
                inline-flex items-center gap-1 text-xs font-semibold
                hover:underline
                focus-visible:ring-2 focus-visible:ring-offset-1
                focus-visible:outline-none
              "
              aria-label={`Register for ${event.title}`}
            >
              <span>Register</span>
              <ExternalLink className="size-3" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
