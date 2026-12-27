import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { formatTradeFairDate, getTradeFairTitle, getUpcomingTradeFairs } from "@/data/trade-fairs";
import { AssetImage } from "@/components/ui/AssetImage";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { Flag, type FlagCode } from "@/components/ui/Flag";
import { assets } from "@/data/assets";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const revalidate = 60;
export const metadata = pageMetadata(
  "Trade Fairs & Exhibitions",
  "View confirmed upcoming Euro Forge trade fairs and verified previous exhibitions, or contact the team about meeting at an event.",
  "/trade-fairs",
);

const previousExhibitionEntries: { number: string; name: string; location: string; flag: FlagCode }[] = [
  { number: "01", name: "Cologne Fair", location: "Germany", flag: "de" },
  { number: "02", name: "Mettex", location: "Russia", flag: "ru" },
  { number: "03", name: "IHF (International Hardware Fair)", location: "Delhi, India", flag: "in" },
  { number: "04", name: "Canton Fair", location: "Guangzhou, China", flag: "cn" },
];

export default function TradeFairsPage() {
  const upcoming = getUpcomingTradeFairs();

  return <>
    <section className="page-hero grid-pattern">
      <div className="shell">
        <h1 className="display" style={{ maxWidth: 1050, margin: "0 0 var(--space-lg)" }}>Trade fairs and exhibitions</h1>
        <p className="body-copy">Meet us at the next fair. Book time at our stand.</p>
      </div>
    </section>
    <section className="section topline">
      <div className="shell">
        <h2 className="section-title">Upcoming exhibitions</h2>
        {upcoming.length > 0 ? <div className="event-grid">
          {upcoming.map((event) => <article className="event-card" id={event.id} key={event.id}>
            <h3>{getTradeFairTitle(event)}</h3>
            {event.image && <AssetImage alt={`${event.name ?? `Exhibition in ${event.city}`} event`} className="event-image" label="Exhibition image unavailable" src={publicAssetIfAvailable(event.image)} />}
            <p className="event-detail"><CalendarDays aria-hidden size={16} />{formatTradeFairDate(event.startDate, event.endDate)}</p>
            <p className="event-detail"><MapPin aria-hidden size={16} />{[event.venue, event.city, event.country].filter(Boolean).join(", ")}</p>
            {event.booth && <p className="event-detail">Booth {event.booth}</p>}
            <p className="body-copy">{event.description}</p>
            <Link className="btn btn-primary" href={`/contact?event=${encodeURIComponent(event.id)}`}>Schedule a meeting</Link>
          </article>)}
        </div> : <p className="notice event-empty">No confirmed upcoming exhibitions are currently listed. Please contact our team for event information.</p>}
      </div>
    </section>
    <section aria-labelledby="previous-exhibitions-title" className="section topline previous-exhibitions-section">
      <div className="shell">
        <div className="previous-exhibitions-content">
          <h2 className="section-title" id="previous-exhibitions-title">Where we have exhibited</h2>
          <p className="body-copy">International fairs we have taken part in.</p>
          <ol className="previous-exhibition-list">
            {previousExhibitionEntries.map((event) => <li key={event.number}>
              <span aria-hidden className="previous-exhibition-number">{event.number}</span>
              <div className="previous-exhibition-info">
                <h3>{event.name}</h3>
              </div>
              <p className="previous-exhibition-location">
                <Flag code={event.flag} />{event.location}
              </p>
            </li>)}
          </ol>
          <section aria-labelledby="international-presence-heading" className="previous-exhibition-gallery">
            <h2 className="section-title" id="international-presence-heading">A glimpse of our international presence</h2>
            <PhotoGallery
              className="international-event-gallery"
              images={assets.internationalEvents
                .map((src, index) => ({ src, alt: `Euro Forge at an exhibition` }))
                .filter(({ src }) => Boolean(publicAssetIfAvailable(src)))}
              label="Euro Forge international presence photographs"
              sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
            />
          </section>
        </div>
      </div>
    </section>
  </>;
}
