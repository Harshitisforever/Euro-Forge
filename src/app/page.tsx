import Link from "next/link";
import { HeroSection } from "@/components/hero/HeroSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assets } from "@/data/assets";
import { company } from "@/data/company";
import { AssetImage } from "@/components/ui/AssetImage";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { pageMetadata } from "@/lib/page-metadata";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { publicAssetIfAvailable } from "@/lib/public-asset";
import { getNextTradeFair } from "@/data/trade-fairs";
import { manufacturingGalleryImages } from "@/data/manufacturing-images";
import { ExportMap } from "@/components/global/ExportMap";
import { ToolShowcase } from "@/components/home/ToolShowcase";
import { ProductRangeAccordion } from "@/components/home/ProductRangeAccordion";

export const revalidate = 60;
export const metadata = pageMetadata("Automotive Hand Tools Manufacturer & Exporter in India", "Euro Forge manufactures and exports automotive hand tools from Jalandhar, India: wheel wrenches, sockets, drive and workshop tools. ISO 9001 certified, SEDEX member.", "/");

const helpLinks = [
  { label: "Choosing from the range", href: "/products" },
  { label: "Comparing product families", href: "/products#product-index" },
  { label: "How the tools are made", href: "/manufacturing" },
  { label: "Quality certificates", href: "/quality" },
  { label: "Talking to the team", href: "/contact" },
];

export default function HomePage() {
  const nextTradeFair = getNextTradeFair();
  return <>
    <div className="home-split">
      <HeroSection event={nextTradeFair} />
      <ToolShowcase />
    </div>
    <section className="section section-center" id="intro">
      <div className="shell">
        <SectionHeading title="Our product range" copy="Newly developed tools, our automotive range, and merchandising products: woodworking, plumbing, spanners and vices. Open a range to see what is in it." />
        <ScrollReveal><ProductRangeAccordion /></ScrollReveal>
      </div>
    </section>
    <ExportMap />
    <section className="section">
      <div className="shell split">
        <AssetImage alt="Euro Forge hand tool factory in Jalandhar, Punjab" className="split-photo" label="Euro Forge facility, Jalandhar" src={publicAssetIfAvailable(assets.factory)} />
        <div><h2 className="section-title">Made in-house in Jalandhar</h2><p className="body-copy">{company.productionUnits} production units, our own machinery and a testing lab.</p><Link className="btn" href="/manufacturing">How we make them</Link></div>
      </div>
    </section>
    <section className="section section-center">
      <div className="shell">
        <SectionHeading title="Inside the factory" />
        <ScrollReveal><PhotoGallery images={manufacturingGalleryImages.map((src, index) => ({ src, alt: `Euro Forge factory, Jalandhar, photo ${index + 1}` }))} label="Euro Forge factory photography" /></ScrollReveal>
      </div>
    </section>
    <section className="section">
      <div className="shell split">
        <div><h2 className="section-title">ISO 9001 and ISO 45001 certified, SEDEX member</h2><p className="body-copy">Product checks and operator training happen in our own testing lab.</p><Link className="btn" href="/quality">View certificates</Link></div>
        <AssetImage alt="Euro Forge hand tool testing lab" className="split-photo" label="Euro Forge training and testing lab" src={publicAssetIfAvailable(assets.lab)} />
      </div>
    </section>
    <section className="section">
      <div className="shell split">
        <AssetImage alt="Euro Forge automotive hand tools catalogue" className="split-photo split-photo-contain" label="Euro Forge product catalogue" objectFit="contain" src={publicAssetIfAvailable(assets.catalogueCover)} />
        <div><h2 className="section-title">The full catalogue</h2><p className="body-copy">Sizes, packing and codes for every tool, online or as a PDF.</p><div className="section-action-row"><Link className="btn btn-primary" href="/catalogue">View catalogue</Link><a className="btn" href={assets.cataloguePdf} rel="noreferrer" target="_blank">Download PDF</a></div></div>
      </div>
    </section>
    <section className="section section-tint section-center">
      <div className="shell">
        <SectionHeading title="Tell us what you need" copy="Send a product code, size or application. Our team will reply." />
        <div className="section-action-row"><Link className="btn btn-primary" href="/contact">Start an enquiry</Link></div>
        <ul className="help-list">{helpLinks.map((item) => <li key={item.label}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        <p className="label home-address">{company.address}</p>
      </div>
    </section>
  </>;
}
