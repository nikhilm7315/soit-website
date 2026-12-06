import React from "react";
import Image from "next/image";
import { Calendar, Sparkles } from "lucide-react";
import type { FeaturedNewsProps } from "./types";

export default function FeaturedNewsCard({ item }: FeaturedNewsProps) {
  return (
    <article
      className="
        group flex h-full flex-col overflow-hidden rounded-2xl border
        border-slate-200/90 bg-white shadow-xs transition-all duration-300
        hover:border-slate-300 hover:shadow-md
      "
    >
      {/* Visual Image Banner */}
      <div className="
        relative aspect-16/10 w-full overflow-hidden bg-slate-100
        sm:aspect-video
      ">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="
            object-cover transition-transform duration-500 ease-out
            group-hover:scale-103
          "
          unoptimized
          priority
        />
        {/* Featured Tag Overlay */}
        <div className="
          absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5
          rounded-full bg-slate-900/85 px-3 py-1 text-[11px] font-semibold
          text-white backdrop-blur-md
        ">
          <Sparkles className="size-3 text-amber-400" />
          <span>Featured Story</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="
        flex flex-1 flex-col p-6
        sm:p-7
      ">
        {/* Date Meta */}
        <div className="
          mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-wider
          text-slate-500 uppercase
        ">
          <Calendar className="size-3.5 text-red-600" />
          <time>{item.date}</time>
        </div>

        {/* Title */}
        <h3 className="
          group-hover:text-primary
          mb-3 text-xl font-bold tracking-tight text-gray-900 transition-colors
          sm:text-2xl
        ">
          {item.title}
        </h3>

        {/* Excerpt */}
        <p className="
          line-clamp-4 text-sm/relaxed text-gray-600
          sm:text-base/relaxed
        ">
          {item.excerpt}
        </p>
      </div>
    </article>
  );
}
