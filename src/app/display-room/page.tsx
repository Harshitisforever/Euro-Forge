import Link from "next/link";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assets } from "@/data/assets";
import { pageMetadata } from "@/lib/page-metadata";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const metadata = pageMetadata(
  "Display & Meeting Room",
  "Explore the Euro Forge product display room and learn about customer meetings at the Jalandhar facility.",
  "/display-room",
);

const displayRoomAspectRatios = [16 / 9, 9 / 16, 16 / 9, 16 / 9, 1187 / 720, 9 / 16, 9 / 16, 9 / 16];
const displayRoomPhotos = assets.displayRoom
  .map((src, index) => ({ src, alt: `Euro Forge product display room`, aspectRatio: displayRoomAspectRatios[index] }))
  .filter(({ src }) => Boolean(publicAssetIfAvailable(src)));
const displayRoomLandscapes = displayRoomPhotos.filter(({ aspectRatio }) => aspectRatio >= 1);
const displayRoomPortraits = displayRoomPhotos.filter(({ aspectRatio }) => aspectRatio < 1);
const displayRoomImages = displayRoomLandscapes.flatMap((image, index) => {
  const portrait = displayRoomPortraits[index];
  return portrait ? [image, portrait] : [image];
});
const meetingRoomImages = assets.meetingRoom
  .map((src, index) => ({ src, alt: `Euro Forge meeting room` }))
  .filter(({ src }) => Boolean(publicAssetIfAvailable(src)));

export default function DisplayRoomPage() {
  return <>
    <section className="page-hero grid-pattern">
      <div className="shell">
        <h1 className="display" style={{ maxWidth: 1050, margin: "0 0 var(--space-lg)" }}>See the range, then talk it through</h1>
        <p className="body-copy">Every product on the wall, and a room to talk it through.</p>
        <nav aria-label="On this page" className="display-room-nav">
          <a href="#display-room">Display room</a>
          <a href="#meeting-room">Meeting room</a>
        </nav>
      </div>
    </section>
    <section className="section topline" id="display-room">
      <div className="shell">
        <SectionHeading
          copy="Our display room shows the full Euro Forge range: lug and cross wrenches, L spanners, angle wrenches, tubular box spanners, T-handles and more, so visiting buyers can see and handle every product."
          title="See the full range in person"
        />
        <PhotoGallery
          className="display-room-gallery"
          images={displayRoomImages}
          label="Euro Forge product display room"
          objectFit="contain"
          sizes="(max-width: 480px) 50vw, (max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
        />
      </div>
    </section>
    <section className="section topline" id="meeting-room">
      <div className="shell">
        <div className="meeting-room-layout">
          <div className="meeting-room-copy">
          <SectionHeading
            copy="Visiting customers are hosted in our meeting room, next to the display walls, for product discussions, specification reviews and price negotiations."
            title="A quiet room to talk things through"
          />
            <Link className="btn btn-primary" href="/contact">Plan a visit</Link>
          </div>
        </div>
        <PhotoGallery
          className="meeting-room-gallery"
          images={meetingRoomImages}
          label="Euro Forge meeting room"
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
      </div>
    </section>
  </>;
}
