import Link from "next/link";
import { company } from "@/data/company";
import { BackToTop } from "@/components/layout/BackToTop";
import { Brand } from "@/components/layout/Brand";

const links = [["About Us", "/about"], ["Product Range", "/products"], ["Manufacturing", "/manufacturing"], ["Quality", "/quality"], ["Catalogue", "/catalogue"], ["Trade Fairs", "/trade-fairs"], ["CSR", "/csr"], ["Contact", "/contact"]];

export function Footer({ logoAvailable }: { logoAvailable: boolean }) {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-grid">
        <div>
          <Brand hasLogo={logoAvailable} />
          <p className="footer-tagline">{company.tagline}</p>
          <p className="footer-location">{company.location}</p>
        </div>
        <div>
          <div className="footer-links">{links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div>
        </div>
        <div className="footer-contact">
          <p className="footer-contact-label">Business enquiries</p>
          <div className="footer-contact-list">
            {company.phones.map((phone) => <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>{phone}</a>)}
            {company.emails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}
          </div>
          <Link className="footer-contact-cta" href="/contact">Contact the team</Link>
        </div>
      </div>
      <div className="footer-bottom topline">
        <span>© {new Date().getFullYear()} Euro Forge. All rights reserved.</span>
        <BackToTop />
      </div>
    </div>
  </footer>;
}
