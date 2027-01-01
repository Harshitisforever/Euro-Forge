import { LeadershipSection } from "@/components/about/LeadershipSection";
import { CertificationGrid } from "@/components/quality/CertificationGrid";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assets } from "@/data/assets";
import { company } from "@/data/company";
import { history } from "@/data/history";
import { manufacturingFloorPhoto } from "@/data/manufacturing-images";
import { pageMetadata } from "@/lib/page-metadata";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const metadata = pageMetadata("Company Profile", "Learn about Euro Forge, an automotive hand tools manufacturer and exporter established in 2007 in Jalandhar, India, and its documented production facilities.", "/about");

export default function AboutPage() {
  const productionImages = [
    ...(manufacturingFloorPhoto ? [{ alt: "Euro Forge manufacturing machinery", caption: "Production machinery", src: manufacturingFloorPhoto }] : []),
    ...assets.productionUnits
      .map((src, index) => ({ alt: `Euro Forge factory photo ${index + 1}`, caption: `Factory photo 0${index + 1}`, src }))
      .filter(({ src }) => Boolean(publicAssetIfAvailable(src))),
  ];

  return <>
    <section className="page-hero about-hero grid-pattern">
      <div className="shell">
        <h1 className="display" style={{ maxWidth: 1050, margin: "0 0 var(--space-lg)" }}>Hand tool makers in Jalandhar, since 2007</h1>
        <p className="body-copy">Automotive hand tools, made in our own units and exported worldwide.</p>
        <div className="about-opening">
          <LeadershipSection />
          <section aria-labelledby="history-heading" id="history">
            <h2 className="about-opening-title" id="history-heading">Our history</h2>
            <ol className="history-list">
              {history.map(({ when, title, text }) => <li key={when}>
                <span className="history-when">{when}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>)}
            </ol>
          </section>
        </div>
      </div>
    </section>

    <section aria-labelledby="company-profile-heading" className="section topline" id="company-profile">
      <div className="shell">
        <SectionHeading
          id="company-profile-heading"
          title="Hand tools for workshop and service work"
          copy="The EF 100–138 catalogue covers wheel, socket, drive, workshop and specialist service tools across eight product families."
        />
        <div className="stat-row about-profile-stat-row">
          <div className="stat"><strong>2007</strong><span>Established</span></div>
          <div className="stat"><strong>{company.productionUnits}</strong><span>Production units</span></div>
          <div className="stat"><strong>160+</strong><span>Workforce</span></div>
        </div>
        <div aria-label="Euro Forge catalogue and location facts" className="about-profile-strip">
          <div className="about-profile-fact"><strong>11</strong><span>Countries</span></div>
          <div className="about-profile-fact"><strong>1 Million pieces/month</strong><span>Production Capacity</span></div>
          <div className="about-profile-fact"><strong>20% margin</strong><span>Empty Capacity</span></div>
          <div className="about-profile-fact"><strong>Jalandhar</strong><span>Punjab, India</span></div>
        </div>
      </div>
    </section>

    <section aria-labelledby="production-infrastructure-heading" className="section topline" id="production-infrastructure">
      <div className="shell">
        <SectionHeading
          id="production-infrastructure-heading"
          title="Five production units in Jalandhar"
          copy="Photos from our factory floor. Select any photo to see it full size."
        />
        <PhotoGallery
          className="production-unit-grid"
          images={productionImages}
          label="Euro Forge manufacturing and factory photographs"
          sizes="(max-width: 760px) 100vw, 50vw"
        />
      </div>
    </section>

    <section aria-labelledby="certifications" className="section topline">
      <div className="shell">
        <SectionHeading
          id="certifications"
          title="Certificates and management systems"
          copy="The certificates and management systems Euro Forge works to."
        />
        <CertificationGrid />
      </div>
    </section>
  </>;
}
