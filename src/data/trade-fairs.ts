export interface TradeFair {
  id: string;
  name?: string;
  city: string;
  country: string;
  startDate: string;
  endDate: string;
  venue?: string;
  booth?: string;
  description: string;
  eventUrl?: string;
  image?: string;
  active: boolean;
}

export const tradeFairs: TradeFair[] = [
  {
    id: "cologne-exhibition-2026",
    name: "Asia-Pacific Sourcing fair by Koelnmesse",
    city: "Cologne",
    country: "Germany",
    startDate: "2027-03-09",
    endDate: "2027-03-11",
    description: "Meet our team to discuss our automotive hand tools and business opportunities.",
    active: true,
  },
];

export const previousExhibitions = [
  { id: "cologne-fair", name: "Cologne Fair, Germany" },
  { id: "mettex", name: "Mettex, Russia" },
  { id: "ihf", name: "IHF (International Hardware Fair), India, Delhi" },
  { id: "canton-fair", name: "Canton Fair" },
];

function dateOnly(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatTradeFairDate(startDate: string, endDate: string): string {
  const start = dateOnly(startDate);
  const end = dateOnly(endDate);
  const sameMonth = start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth();
  const dateFormat = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  if (!sameMonth) return `${dateFormat.format(start)}–${dateFormat.format(end)}`;

  const monthYear = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(end);
  const dayFormat = new Intl.DateTimeFormat("en", { day: "numeric" });
  return `${dayFormat.format(start)}–${dayFormat.format(end)} ${monthYear}`;
}

export function getTradeFairTitle(event: TradeFair): string {
  return `Meet Euro Forge in ${event.city}${event.name ? ` (${event.name})` : ""}`;
}

export function getUpcomingTradeFairs(now = new Date(), events: readonly TradeFair[] = tradeFairs): TradeFair[] {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return events
    .filter((event) => event.active && dateOnly(event.endDate) >= today)
    .sort((left, right) => dateOnly(left.startDate).getTime() - dateOnly(right.startDate).getTime());
}

export function getNextTradeFair(now = new Date(), events: readonly TradeFair[] = tradeFairs): TradeFair | undefined {
  return getUpcomingTradeFairs(now, events)[0];
}
