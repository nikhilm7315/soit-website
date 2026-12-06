import React from "react";
import { MapPin, Users, ExternalLink, CalendarDays } from "lucide-react";
import EventDateBadge from "./EventDateBadge";
import { formatEventDateTime, isValidRegistrationUrl } from "./utils";
import type { FeaturedEventProps } from "./types";

export default function FeaturedEventCard({ event }: FeaturedEventProps) {
  const hasValidRegistration = isValidRegistrationUrl(event.registrationUrl);

  return (
    <article
      className="
        group flex h-full flex-col overflow-hidden rounded-2xl border
        border-slate-200/90 bg-white shadow-xs transition-all duration-300
        hover:border-slate-300 hover:shadow-md
      "
    >
      {/* Visual Date-Based Banner */}
      <EventDateBadge start={event.start} end={event.end} variant="banner" />

      {/* Content Area */}
      <div className="
        flex flex-1 flex-col p-6
        sm:p-7
      ">
        {/* Title */}
        <h3 className="
          group-hover:text-primary
          mb-3 text-xl font-bold tracking-tight text-gray-900 transition-colors
          sm:text-2xl
        ">
          {event.title}
        </h3>

        {/* Description */}
        <p className="
          line-clamp-4 text-sm/relaxed text-gray-600
          sm:text-base/relaxed
        ">
          {event.description}
        </p>

        {/* Structured Metadata Grid */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <dl className="
            grid grid-cols-1 gap-3 text-xs text-gray-600
            sm:grid-cols-2
          ">
            {/* Start Time */}
            <div className="flex items-start gap-2">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-red-600" />
              <div>
                <dt className="font-semibold text-gray-800">Date & Time</dt>
                <dd className="text-slate-600">
                  <time dateTime={event.start}>
                    {formatEventDateTime(event.start)} IST
                  </time>
                </dd>
              </div>
            </div>

            {/* Venue */}
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-red-600" />
              <div>
                <dt className="font-semibold text-gray-800">Venue</dt>
                <dd className="line-clamp-2 text-slate-600" title={event.location}>
                  {event.location}
                </dd>
              </div>
            </div>

            {/* Organizer */}
            {event.organizer && (
              <div className="
                flex items-start gap-2
                sm:col-span-2
              ">
                <Users className="mt-0.5 size-4 shrink-0 text-red-600" />
                <div>
                  <dt className="font-semibold text-gray-800">Organized By</dt>
                  <dd className="line-clamp-1 text-slate-600" title={event.organizer}>
                    {event.organizer}
                  </dd>
                </div>
              </div>
            )}
          </dl>
        </div>

        {/* Contextual Action (Register / Apply) */}
        {hasValidRegistration && (
          <div className="mt-6 pt-2">
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-accent
                hover:bg-accent-dark
                focus-visible:ring-accent
                inline-flex items-center justify-center gap-2 rounded-xl px-5
                py-2.5 text-sm font-semibold text-white shadow-xs transition-all
                duration-200
                hover:shadow-md
                focus-visible:ring-2 focus-visible:ring-offset-2
                focus-visible:outline-none
              "
              aria-label={`Register for ${event.title}`}
            >
              <span>Register Now</span>
              <ExternalLink className="size-4" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
