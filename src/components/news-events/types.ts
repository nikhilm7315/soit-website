import type { CalendarEvent } from "@/lib/calendar/events";

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
}

export interface FeaturedNewsProps {
  item: NewsItem;
}

export interface SupportingNewsCardProps {
  item: NewsItem;
}

export interface FeaturedEventProps {
  event: CalendarEvent;
}

export interface SupportingEventCardProps {
  event: CalendarEvent;
}

export interface NewsEventsHeaderProps {
  activeTab: "news" | "events";
  onTabChange: (tab: "news" | "events") => void;
  onTabKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}
