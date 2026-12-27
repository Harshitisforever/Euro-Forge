import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssetImage } from "@/components/ui/AssetImage";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { CertificationGrid } from "@/components/quality/CertificationGrid";
import { assets } from "@/data/assets";
import { pageMetadata } from "@/lib/page-metadata";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const metadata = pageMetadata("Quality Management & Testing", "Review Euro Forge's quality management information and documented training and testing lab. Certificate details require original document verification.", "/quality");

export default function QualityPage() {
  return <>
    <section className="page-hero grid-pattern"><div className="shell"><h1 className="display" style={{ maxWidth: 1100, margin: "0 0 var(--space-lg)" }}>Quality and testing</h1><p className="body-copy">ISO 9001:2015 and ISO 45001:2018 certified. Open any certificate below.</p></div></section>
    <section className="section topline"><div className="shell"><SectionHeading title="Certificates and management systems" />
      <CertificationGrid />
    </div></section>
    <section className="section topline"><div className="shell" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 42, alignItems: "center" }}><div><h2 className="section-title" style={{ marginBottom: "var(--space-md)" }}>A lab for testing and training</h2><p className="body-copy">We run our own lab for product checks and for training the people who make the tools.</p></div><AssetImage alt="Euro Forge testing and training lab" label="Euro Forge training and testing lab" src={publicAssetIfAvailable(assets.lab)} /></div></section>
    <section className="section topline"><div className="shell">
      <SectionHeading title="Inside the lab" copy="Testing equipment and training sessions at Euro Forge." />
      <PhotoGallery images={assets.trainingAndTesting.map((src, index) => ({ src, alt: `Euro Forge training and testing lab ${index + 1}` })).filter(({ src }) => Boolean(publicAssetIfAvailable(src)))} label="Euro Forge training and testing lab" />
    </div></section>
  </>;
}
