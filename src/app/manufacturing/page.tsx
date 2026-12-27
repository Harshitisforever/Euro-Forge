import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssetImage } from "@/components/ui/AssetImage";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { assets } from "@/data/assets";
import { pageMetadata } from "@/lib/page-metadata";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { publicAssetIfAvailable } from "@/lib/public-asset";
import { company } from "@/data/company";

export const metadata = pageMetadata("Automotive Hand Tool Manufacturing", "Explore Euro Forge's documented production units, machinery and training and testing lab for automotive hand tools in Jalandhar, India.", "/manufacturing");

type ManufacturingStage = {
  number: string;
  title: string;
  images: string[];
  imageAlt?: string;
  objectFit?: "contain" | "cover";
};

const manufacturingStages: ManufacturingStage[] = [
  { number: "01", title: "Raw material verification", images: ["/assets/manufacture/1. raw material.png"] },
  { number: "02", title: "Hot forging", images: ["/assets/manufacture/2 hot forging.png"] },
  { number: "03", title: "Machining", images: ["/assets/manufacture/3 cnc machining.png"] },
  { number: "04", title: "Hot bending", images: ["/assets/manufacture/4 Hot Bending.png"] },
  { number: "05", title: "Marking", images: ["/assets/manufacture/5 Marking.png"] },
  { number: "06", title: "Heat treatment & induction hardening", images: ["/assets/manufacture/6 Heat Treatment & Induction Hardening.png"] },
  { number: "07", title: "Shot blasting", images: ["/assets/manufacture/7 Shot Blasting.png"] },
  { number: "08", title: "Grinding & polishing", images: ["/assets/manufacture/8 Grinding & Polishing.png"] },
  { number: "09", title: "Electroplating & finishing", images: ["/assets/manufacture/9 Electroplating & Surface Finishing.png"] },
  { number: "10", title: "100% gauge verification", images: ["/assets/manufacture/10.Gauge Verification.png"] },
  { number: "11", title: "Fully Automatic In-house Lab", images: ["/assets/manufacture/11. Chemical Analysis of Raw Material & Coating Tests.png"] },
  { number: "12", title: "Packaging", images: ["/assets/manufacture/12 Packaging.png"] },
  { number: "13", title: "Pre-dispatch inspection (PDI)", images: ["/assets/manufacture/13 Pre Dispatch Inspection.png"] },
  { number: "14", title: "Container inspection & dispatch", images: ["/assets/manufacture/14 Container inspection.png"], imageAlt: "Euro Forge 7-point container inspection checklist", objectFit: "contain" },
];

export default function ManufacturingPage() {
  return <>
    <section className="page-hero grid-pattern"><div className="shell"><h1 className="display" style={{ maxWidth: 1000, margin: "0 0 var(--space-lg)" }}>How our hand tools are made</h1><p className="body-copy">Five units, 14 stages, one testing lab. All in Jalandhar.</p></div></section>
    <section className="section topline"><div className="shell">
      <SectionHeading title="Facilities, machinery and testing" copy="Five production units, backed by our own machinery and a training and testing lab." />
      <div className="stat-row"><div className="stat"><strong>{String(company.productionUnits).padStart(2, "0")}</strong><span>Production units</span></div><div className="stat"><strong>CNC</strong><span>Machinery referenced in company material</span></div><div className="stat"><strong>Lab</strong><span>Training and testing facility documented</span></div></div>
      <ScrollReveal className="process-grid">
        {[["01", "Five production units", "Five facilities supporting manufacturing and associated operations in Jalandhar.", assets.factory], ["02", "Modern machinery", "CNC equipment, machining lines and finishing infrastructure across the manufacturing programme.", assets.cnc], ["03", "Testing-led quality", "A dedicated training and testing lab supports the quality-first production approach.", assets.lab]].map(([number, title, copy, image]) => <article key={number}><AssetImage alt={`${title} at Euro Forge`} label={`Factory photography required — ${title}`} src={publicAssetIfAvailable(image)} /><h3>{title}</h3><p>{copy}</p></article>)}
      </ScrollReveal>
    </div></section>
    <section aria-labelledby="manufacturing-workflow-title" className="section topline">
      <div className="shell">
        <SectionHeading
          copy="Every tool moves through a controlled 14-stage process inside our own units, so we control quality and lead time at every step."
          id="manufacturing-workflow-title"
          title="From raw material to dispatch, all in-house"
        />
        <ScrollReveal className="manufacturing-stage-grid">
          {manufacturingStages.map((stage) => {
            const images = stage.images.flatMap((image, index) => {
              const src = publicAssetIfAvailable(image);
              return src ? [{ src, alt: stage.imageAlt ?? `${stage.title} at Euro Forge${stage.images.length > 1 ? `, photograph ${index + 1}` : ""}` }] : [];
            });
            return <article className="manufacturing-stage-card" key={stage.number}>
              {images.length > 0
                ? <PhotoGallery
                    className={`manufacturing-stage-photos${images.length > 1 ? " has-multiple" : ""}`}
                    images={images}
                    label={`Stage ${stage.number} / ${stage.title}`}
                    objectFit={stage.objectFit ?? "cover"}
                    sizes="(max-width: 480px) 100vw, (max-width: 760px) 50vw, 25vw"
                  />
                : <div className="manufacturing-stage-photos">
                    <AssetImage
                      alt=""
                      className="manufacturing-stage-image"
                      label="Container inspection photo coming soon"
                    />
                  </div>}
              <div className="manufacturing-stage-copy">
                <span aria-hidden className="manufacturing-stage-number">{stage.number}</span>
                <h3>{stage.title}</h3>
              </div>
            </article>;
          })}
        </ScrollReveal>
      </div>
    </section>
  </>;
}
