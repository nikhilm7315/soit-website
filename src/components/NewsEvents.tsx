"use client";

import { useState, useCallback, useRef, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { newsItems } from "@/data/news_and_events/news";
import { validateEvents, type CalendarEvent } from "@/lib/calendar/events";
import NewsEventsHeader from "./news-events/NewsEventsHeader";
import FeaturedNewsCard from "./news-events/FeaturedNewsCard";
import SupportingNewsCard from "./news-events/SupportingNewsCard";
import FeaturedEventCard from "./news-events/FeaturedEventCard";
import SupportingEventCard from "./news-events/SupportingEventCard";
import EventEmptyState from "./news-events/EventEmptyState";
import EventLoadingSkeleton from "./news-events/EventLoadingSkeleton";

export default function NewsEvents() {
  const [activeTab, setActiveTab] = useState<"news" | "events">("news");

  const [events, setEvents] = useState<readonly CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requested = useRef(false);

  const handleTabChange = useCallback((tab: "news" | "events") => {
    setActiveTab(tab);
    if (tab !== "events" || requested.current) return;
    requested.current = true;
    setLoading(true);
    void (async () => {
      try {
        const response = await fetch("/api/calendar-events", { cache: "no-store" });
        if (!response.ok) throw new Error("Unable to load events");
        const data = await response.json();
        if (data?.success !== true) throw new Error("Invalid event response");
        setEvents(validateEvents(data.events));
      } catch {
        setError("Upcoming events are temporarily unavailable. Please reload the page to try again.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next: "news" | "events" =
      event.key === "Home"
        ? "news"
        : event.key === "End"
          ? "events"
          : activeTab === "news"
            ? "events"
            : "news";
    handleTabChange(next);
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`#${next}-tab`)
      ?.focus();
  };

  const upcomingEvents = events
    .filter(
      (event) =>
        event.eventScope === "campus" &&
        event.status === "scheduled" &&
        Date.parse(event.end) > Date.now()
    )
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .slice(0, 3);

  const displayNews = newsItems.slice(0, 3);
  const featuredNews = displayNews[0];
  const supportingNews = displayNews.slice(1);

  const featuredEvent = upcomingEvents[0];
  const supportingEvents = upcomingEvents.slice(1);

  return (
    <section
      id="news-events"
      className="
        relative border-y border-slate-200/60 bg-linear-to-b from-slate-50/70
        via-white to-slate-50/40 py-12
        md:py-16
      "
      aria-label="News and Upcoming Events"
    >
      <div className="
        container mx-auto px-4
        sm:px-6
        lg:px-8
      ">
        {/* Unified Section Header & Tab Controls */}
        <NewsEventsHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onTabKeyDown={handleTabKeyDown}
        />

        {/* Tab Panel */}
        <div
          id={`${activeTab}-panel`}
          role="tabpanel"
          aria-labelledby={`${activeTab}-tab`}
          tabIndex={0}
          className="
            min-h-[380px] rounded-2xl
            focus-visible:ring-2 focus-visible:ring-red-500
            focus-visible:ring-offset-4 focus-visible:outline-none
          "
        >
          {activeTab === "news" ? (
            /* Latest News: 1 Featured + 2 Supporting Cards */
            <div className="
              grid grid-cols-1 gap-6
              lg:grid-cols-12
            ">
              {featuredNews && (
                <div className="lg:col-span-7">
                  <FeaturedNewsCard item={featuredNews} />
                </div>
              )}
              {supportingNews.length > 0 && (
                <div className="
                  flex flex-col gap-6
                  lg:col-span-5
                ">
                  {supportingNews.map((item) => (
                    <SupportingNewsCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Upcoming Events */
            <div aria-busy={loading}>
              {loading ? (
                <EventLoadingSkeleton />
              ) : error ? (
                <EventEmptyState message={error} isError={true} />
              ) : upcomingEvents.length === 0 ? (
                <EventEmptyState message="No upcoming campus events have been announced yet. Please check back soon." />
              ) : (
                <div className="
                  grid grid-cols-1 gap-6
                  lg:grid-cols-12
                ">
                  {/* Single event: centered 8-column card; Multiple: 7-column featured */}
                  {featuredEvent && (
                    <div
                      className={
                        upcomingEvents.length === 1
                          ? "lg:col-span-8 lg:col-start-3"
                          : "lg:col-span-7"
                      }
                    >
                      <FeaturedEventCard event={featuredEvent} />
                    </div>
                  )}

                  {/* Supporting Events: 5-column vertical stack */}
                  {supportingEvents.length > 0 && (
                    <div className="
                      flex flex-col gap-6
                      lg:col-span-5
                    ">
                      {supportingEvents.map((event) => (
                        <SupportingEventCard key={event.id} event={event} />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* View All Events Link */}
              {!loading && !error && upcomingEvents.length > 0 && (
                <div className="mt-10 text-center">
                  <Link
                    href="/calendars"
                    className="
                      group
                      hover:text-primary
                      inline-flex items-center gap-2 rounded-xl border
                      border-slate-300/80 bg-white px-6 py-3 text-sm
                      font-semibold text-slate-700 shadow-xs transition-all
                      duration-200
                      hover:border-slate-400 hover:bg-slate-50 hover:shadow-sm
                      focus-visible:ring-2 focus-visible:ring-red-500
                      focus-visible:ring-offset-2 focus-visible:outline-none
                    "
                  >
                    <span>View All Events</span>
                    <ArrowRight className="
                      text-accent size-4 transition-transform duration-200
                      group-hover:translate-x-1
                    " />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
