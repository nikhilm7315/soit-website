import React from "react";

export default function EventLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading upcoming events"
      className="
        grid grid-cols-1 gap-6
        lg:grid-cols-12
      "
    >
      {/* Featured Card Skeleton */}
      <div className="
        flex flex-col overflow-hidden rounded-2xl border border-slate-200/80
        bg-white p-0 shadow-xs
        lg:col-span-7
      ">
        <div className="
          aspect-16/10 w-full animate-pulse bg-slate-200
          sm:aspect-video
        " />
        <div className="
          space-y-4 p-6
          sm:p-7
        ">
          <div className="h-4 w-32 animate-pulse rounded-md bg-slate-200" />
          <div className="h-7 w-3/4 animate-pulse rounded-md bg-slate-200" />
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded-md bg-slate-200" />
            <div className="h-4 w-5/6 animate-pulse rounded-md bg-slate-200" />
            <div className="h-4 w-2/3 animate-pulse rounded-md bg-slate-200" />
          </div>
          <div className="border-t border-slate-100 pt-5">
            <div className="
              grid grid-cols-1 gap-3
              sm:grid-cols-2
            ">
              <div className="h-8 w-full animate-pulse rounded-md bg-slate-100" />
              <div className="h-8 w-full animate-pulse rounded-md bg-slate-100" />
            </div>
          </div>
        </div>
      </div>

      {/* Supporting Cards Skeleton */}
      <div className="
        flex flex-col gap-6
        lg:col-span-5
      ">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="
              flex flex-1 flex-col overflow-hidden rounded-2xl border
              border-slate-200/80 bg-white p-4 shadow-xs
              sm:flex-row sm:items-center sm:gap-5 sm:p-5
            "
          >
            <div className="
              h-28 w-24 shrink-0 animate-pulse rounded-xl bg-slate-200
              sm:h-32 sm:w-28
            " />
            <div className="
              mt-3.5 flex flex-1 flex-col justify-center space-y-3
              sm:mt-0
            ">
              <div className="h-3 w-28 animate-pulse rounded-md bg-slate-200" />
              <div className="h-5 w-4/5 animate-pulse rounded-md bg-slate-200" />
              <div className="h-3.5 w-1/2 animate-pulse rounded-md bg-slate-200" />
              <div className="h-3 w-full animate-pulse rounded-md bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
