import type { Metadata } from "next";
import { ProductExperienceMockup } from "@/components/products/ProductExperienceMockup";

export const metadata: Metadata = {
  title: "Product Experience Preview",
  robots: { index: false, follow: false },
};

export default function ProductExperiencePreviewPage() {
  return <>
    <section className="page-hero grid-pattern">
      <div className="shell">
        <h1 className="display" style={{ maxWidth: 1050, margin: "0 0 var(--space-lg)" }}>Proposed product and export experience</h1>
        <p className="body-copy">Review the proposed navigation and sample size-page structure before full development. Unprovided size data, drawings and option photos are explicitly marked as pending.</p>
        <p className="notice" style={{ marginTop: "var(--space-lg)", maxWidth: "62ch" }}>Review preview, not customer-facing.</p>
      </div>
    </section>
    <ProductExperienceMockup />
  </>;
}
