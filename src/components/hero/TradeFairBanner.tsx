import Link from "next/link";
import type { TradeFair } from "@/data/trade-fairs";
import { formatTradeFairDate, getTradeFairTitle } from "@/data/trade-fairs";

export function TradeFairBanner({ event }: { event: TradeFair }) {
  const detailsHref = event.eventUrl ?? `/trade-fairs#${encodeURIComponent(event.id)}`;
  const eventTitle = getTradeFairTitle(event);
  const place = [event.city, event.country].filter(Boolean).join(", ");

  return <aside aria-label="Upcoming exhibition" className="hero-trade-fair hero-reveal">
    <p className="hero-trade-fair-title"><span className="hero-trade-fair-label">Upcoming</span> {eventTitle}</p>
    <p className="hero-trade-fair-meta">{formatTradeFairDate(event.startDate, event.endDate)} · {place}{event.booth ? ` · Booth ${event.booth}` : ""}</p>
    <div className="hero-trade-fair-actions">
      <Link className="text-link" href={`/contact?event=${encodeURIComponent(event.id)}`}>Schedule a meeting</Link>
      {event.eventUrl
        ? <a className="text-link" href={event.eventUrl} rel="noreferrer" target="_blank">View event details</a>
        : <Link className="text-link" href={detailsHref}>View event details</Link>}
    </div>
  </aside>;
}
