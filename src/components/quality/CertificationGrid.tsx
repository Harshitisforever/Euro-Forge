import { assets } from "@/data/assets";
import { publicAssetIfAvailable } from "@/lib/public-asset";

function CertificatePreview({ title, subtitle, certificate, mark }: { title: string; subtitle: string; certificate: string; mark: string }) {
  return <article className="cert-card cert-card-preview">
    <div className="certificate-heading">
      <span aria-hidden className="certificate-mark">{mark}</span>
      <h3>{title}</h3>
    </div>
    <div className="certificate-document">
      <iframe loading="lazy" tabIndex={-1} src={`${certificate}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} title={`${title} certificate preview`} />
      <a aria-label={`Open ${title} certificate in a new tab`} className="certificate-open-link" href={certificate} rel="noreferrer" target="_blank"><span>Open certificate</span></a>
    </div>
    <p className="muted certificate-description">{subtitle}</p>
  </article>;
}

function QualityCredentialCard({ title, subtitle }: { title: string; subtitle: string }) {
  return <article className="cert-card quality-credential-card">
    <span aria-hidden className="quality-credential-mark">EF</span>
    <h3>{title}</h3>
    <p className="muted">{subtitle}</p>
  </article>;
}

export function CertificationGrid() {
  const hasCertificate = (asset: string) => Boolean(publicAssetIfAvailable(asset));
  return <div className="cert-grid">
    {hasCertificate(assets.certificates.iso9001) && <CertificatePreview certificate={assets.certificates.iso9001} mark="ISO" subtitle="Quality Management System" title="ISO 9001:2015" />}
    {hasCertificate(assets.certificates.iso45001) && <CertificatePreview certificate={assets.certificates.iso45001} mark="ISO" subtitle="Occupational Health & Safety Management System" title="ISO 45001:2018" />}
    {hasCertificate(assets.certificates.iso14001)
      ? <CertificatePreview certificate={assets.certificates.iso14001} mark="ISO" subtitle="Environmental Management" title="ISO 14001" />
      : <QualityCredentialCard subtitle="Environmental Management" title="ISO 14001" />}
    {hasCertificate(assets.certificates.sedex)
      ? <CertificatePreview certificate={assets.certificates.sedex} mark="SEDEX" subtitle="Supplier Ethical Data Exchange" title="SEDEX" />
      : <QualityCredentialCard subtitle="Supplier Ethical Data Exchange" title="SEDEX" />}
    {hasCertificate(assets.certificates.msmeZedBronze)
      ? <CertificatePreview certificate={assets.certificates.msmeZedBronze} mark="ZED" subtitle="Micro, Small & Medium Enterprises, Bronze" title="MSME ZED Bronze" />
      : <QualityCredentialCard subtitle="Micro, Small & Medium Enterprises, Bronze" title="MSME ZED Bronze" />}
  </div>;
}
