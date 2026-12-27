import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssetImage } from "@/components/ui/AssetImage";
import { FrameFocusRing } from "@/components/ui/FrameFocusRing";
import { assets } from "@/data/assets";
import { pageMetadata } from "@/lib/page-metadata";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const metadata = pageMetadata("Automotive Hand Tools Catalogue", "Browse the Euro Forge EF 100–138 product range online or open the original catalogue PDF for available product references and tables.", "/catalogue");

export default function CataloguePage() {
  return <>
    <section className="page-hero grid-pattern"><div className="shell"><h1 className="display" style={{ maxWidth: 1050, margin: "0 0 var(--space-lg)" }}>Automotive hand tools catalogue</h1><p className="body-copy">Every size, code and packing detail. Online or as a PDF.</p>
      <div className="stat-row" style={{ marginTop: "var(--space-xl)", maxWidth: 760 }}><div className="stat"><strong>40 pages</strong><span>Source catalogue</span></div><div className="stat"><strong>39</strong><span>Product references</span></div><div className="stat"><strong>8</strong><span>Product families</span></div></div>
    </div></section>
    <section className="section topline"><div className="shell" style={{ display: "grid", gridTemplateColumns: ".8fr 1.2fr", gap: 44, alignItems: "center" }}>
      <div><AssetImage alt="Euro Forge source product catalogue" label="Euro Forge product catalogue" src={publicAssetIfAvailable(assets.catalogueCover)} /></div><div><SectionHeading title="The full EF 100–138 catalogue" copy="Open or download the complete catalogue as a PDF. If the preview below does not load in your browser, use the direct link." />
        <div className="section-action-row"><a className="btn btn-primary" download href={assets.cataloguePdf}>Download catalogue <ArrowDownToLine aria-hidden size={15} /></a><a className="btn" href={assets.cataloguePdf} rel="noreferrer" target="_blank">Open in new tab</a><Link className="btn" href="/products">Browse online index</Link></div>
      </div>
    </div></section>
    <section className="section topline"><div className="shell"><h2 className="section-title" style={{ marginBottom: "var(--space-lg)" }}>Preview the catalogue PDF</h2>
      <FrameFocusRing className="catalogue-frame-wrap"><iframe className="catalogue-frame" loading="lazy" src={`${assets.cataloguePdf}#view=FitH`} title="Euro Forge original product catalogue PDF" /></FrameFocusRing>
      <p className="catalogue-note">PDF preview availability depends on the source host. If the PDF preview does not load on your device, <a href={assets.cataloguePdf} rel="noreferrer" style={{ textDecoration: "underline" }} target="_blank">open the original catalogue directly</a>.</p>
    </div></section>
  </>;
}
