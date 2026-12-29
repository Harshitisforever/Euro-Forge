import { AssetImage } from "@/components/ui/AssetImage";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { csr } from "@/data/csr";
import { pageMetadata } from "@/lib/page-metadata";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const metadata = pageMetadata(
  "CSR: Our Social Responsibility",
  "How the family behind Euro Forge gives back in Jalandhar: caring for street animals, free physiotherapy and orthopedic camps, and sewing work for women.",
  "/csr",
);

const gallerySizes = "(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw";

export default function CsrPage() {
  return <>
    <section className="page-hero grid-pattern">
      <div className="shell">
        <h1 className="display" style={{ maxWidth: 1050, margin: "0 0 var(--space-lg)" }}>Our social responsibility</h1>
        <p className="body-copy">The women of our family lead the way in giving back: caring for street animals, supporting free physiotherapy and helping women earn through sewing.</p>
      </div>
    </section>

    <section aria-labelledby="csr-animals" className="section topline">
      <div className="shell">
        <div className="split">
          <AssetImage alt="Dr. Vanita Goswami with her dog Muffin" className="split-photo csr-portrait" label="Dr. Vanita Goswami and Muffin" src={publicAssetIfAvailable(csr.vanitaPhoto)} />
          <div className="csr-profile">
            <h2 className="section-title" id="csr-animals">Dr. Vanita Goswami</h2>
            <p className="leader-role">Psychiatrist and animal carer</p>
            <p className="body-copy">Alongside caring for her patients, Dr. Goswami looks after the animals on our streets. She arranges regular veterinary check-ups, gets injured animals treated and serves them food herself, twice a day, every day.</p>
            <p className="body-copy">With her in the photo is Muffin, who was abandoned on our street. We like to say that Muffin adopted us.</p>
          </div>
        </div>
        <PhotoGallery className="csr-gallery csr-gallery-tall" images={csr.animalCare} label="Animal care photographs" sizes={gallerySizes} />
      </div>
    </section>

    <section aria-labelledby="csr-grandparents" className="section topline">
      <div className="shell split">
        <div className="csr-profile">
          <h2 className="section-title" id="csr-grandparents">A family of teachers</h2>
          <p className="body-copy">Our grandparents spent their lives in education and service. Their example is behind the work on this page.</p>
          <h3>Our grandfather, the late Ajit Goswami</h3>
          <p>Writer, professor of mathematics and physics, and retired Indian military service officer. He gave much of his time to society and started the physiotherapy centre that now carries his name.</p>
          <h3>Our grandmother</h3>
          <p>M.A. in English. She taught at Kendriya Vidyalaya for 25 years as a Post Graduate Teacher of English.</p>
        </div>
        <AssetImage alt="The grandparents of the Goswami family" className="split-photo csr-portrait" label="Our grandparents" src={publicAssetIfAvailable(csr.grandparentsPhoto)} />
      </div>
    </section>

    <section aria-labelledby="csr-physiotherapy" className="section topline">
      <div className="shell">
        <h2 className="section-title" id="csr-physiotherapy">Free physiotherapy for the elderly</h2>
        <p className="body-copy">The Ajit Goswami Physiotherapy Centre is run by Gulistan, a society of senior citizens in Jalandhar. It has treated people in need for more than 13 years and now works from Shri Geeta Mandir, Urban Estate Phase 1.</p>
        <p className="body-copy">The centre was inaugurated there in August 2025 by our family member Padma Shri Vijay Chopra, editor of the Hind Samachar Group, publisher of Punjab Kesari.</p>
        <PhotoGallery className="csr-gallery csr-gallery-three" images={csr.physiotherapy} label="Physiotherapy centre photographs" objectFit="contain" sizes="(max-width: 560px) 100vw, 33vw" />
        <h3 className="csr-subheading">Free health camps</h3>
        <p className="body-copy">Gulistan also holds free orthopedic and diabetic camps, where doctors see patients at no cost.</p>
        <PhotoGallery className="csr-gallery" images={csr.camps} label="Free health camp photographs" sizes={gallerySizes} />
      </div>
    </section>

    <section aria-labelledby="csr-sewing" className="section topline">
      <div className="shell split">
        <div>
          <h2 className="section-title" id="csr-sewing">Sewing skills for women</h2>
          <p className="body-copy">Gulistan teaches women and girls to sew and gives them sewing work, so that they can earn their own living.</p>
        </div>
        <PhotoGallery className="csr-gallery csr-gallery-tall csr-gallery-pair" images={csr.sewing} label="Sewing centre photographs" sizes="(max-width: 760px) 50vw, 25vw" />
      </div>
    </section>
  </>;
}
