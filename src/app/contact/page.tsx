import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { company, directionsUrl, whatsappChatUrl } from "@/data/company";
import { assets } from "@/data/assets";
import { pageMetadata } from "@/lib/page-metadata";
import { AssetImage } from "@/components/ui/AssetImage";
import { publicAssetIfAvailable } from "@/lib/public-asset";
import { formatTradeFairDate, tradeFairs } from "@/data/trade-fairs";

export const metadata = pageMetadata("Contact & Business Enquiries", "Contact Euro Forge in Jalandhar, India, with an enquiry about automotive hand tools, product references or business opportunities.", "/contact");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string; event?: string; message?: string; dimensions?: string; finish?: string }> }) {
  const { product = "", event: eventId, message = "", dimensions = "", finish = "" } = await searchParams;
  const event = tradeFairs.find((fair) => fair.id === eventId && fair.active);
  const initialMessage = event
    ? `I would like to schedule a meeting with Euro Forge at ${event.name ? `${event.name} in ` : "the exhibition in "}${[event.venue, event.city, event.country].filter(Boolean).join(", ")} (${formatTradeFairDate(event.startDate, event.endDate)}). Please contact me to arrange a time.`
    : message;
  const qrPath = publicAssetIfAvailable(assets.whatsappQr);
  const qrAvailable = Boolean(qrPath);
  return <>
    <section className="page-hero grid-pattern"><div className="shell"><h1 className="display" style={{ maxWidth: 1000, margin: "0 0 var(--space-lg)" }}>Contact Euro Forge</h1><p className="body-copy">Ask about a product, size or partnership. Form, email, phone or WhatsApp.</p></div></section>
    <section className="section topline contact-section"><div className="shell">
      <div className="contact-content-grid">
        <div><h2 className="section-title contact-form-title">Send us an enquiry</h2><Suspense fallback={<p className="muted">Loading enquiry form…</p>}><EnquiryForm initialDimensions={dimensions} initialFinish={finish} initialMessage={initialMessage} initialProduct={product} key={`${product}:${eventId ?? ""}:${dimensions}:${finish}:${message}`} /></Suspense></div>
        <aside className="contact-direct-actions">
          <h2 className="section-title contact-details-title">Or reach us directly</h2>
          <div aria-label="Euro Forge contact information" className="contact-details-row" role="group">
            <article className="contact-detail">
              <div className="contact-detail-label"><MapPin aria-hidden size={16} /><p className="label">Factory address</p></div>
              <p className="contact-detail-address">{company.address}</p>
              <p className="contact-detail-note">{company.airportAccess}</p>
            </article>
            <article className="contact-detail">
              <div className="contact-detail-label"><Mail aria-hidden size={16} /><p className="label">Email</p></div>
              <div className="contact-detail-links">{company.emails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}</div>
            </article>
            <article className="contact-detail">
              <div className="contact-detail-label"><Phone aria-hidden size={16} /><p className="label">Telephone</p></div>
              <div className="contact-detail-links">{company.phones.map((phone) => <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>{phone}</a>)}</div>
            </article>
          </div>
          <div className="contact-action-links">
            <a className="btn" href={directionsUrl} rel="noreferrer" target="_blank">Directions to Euro Forge <MapPin aria-hidden size={15} /></a>
            {qrAvailable && <AssetImage alt="WhatsApp contact QR code for Euro Forge" className="contact-whatsapp-qr" label="WhatsApp QR code" src={qrPath} />}
            <a className="btn" href={whatsappChatUrl} rel="noreferrer" target="_blank"><MessageCircle aria-hidden size={16} /> Contact via WhatsApp</a>
          </div>
          {!qrAvailable && <p className="contact-whatsapp-note">Tap the link above to message us on WhatsApp.</p>}
        </aside>
      </div>
    </div></section>
  </>;
}
