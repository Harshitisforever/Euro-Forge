"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type PhotoGalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: number;
};

export function PhotoGallery({ images, label, className = "", sizes = "(max-width: 760px) 100vw, 33vw", objectFit = "cover" }: { images: PhotoGalleryImage[]; label: string; className?: string; sizes?: string; objectFit?: "contain" | "cover" }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selected = selectedIndex === null ? null : images[selectedIndex] ?? null;
  const displayedIndex = selectedIndex ?? 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedIndex(null);
      } else if (images.length > 1 && event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedIndex((index) => index === null ? null : (index - 1 + images.length) % images.length);
      } else if (images.length > 1 && event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedIndex((index) => index === null ? null : (index + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, selectedIndex]);

  const showPrevious = () => setSelectedIndex((index) => index === null ? null : (index - 1 + images.length) % images.length);
  const showNext = () => setSelectedIndex((index) => index === null ? null : (index + 1) % images.length);

  return <>
    <div aria-label={label} className={`photo-grid ${className}`}>
      {images.map((image, index) => <button aria-label={`View full-size image: ${image.alt}`} className={`photo-card${image.aspectRatio && image.aspectRatio < 1 ? " photo-card-portrait" : ""}`} key={image.src} onClick={() => setSelectedIndex(index)} type="button">
        <span className="photo-card-image" style={image.aspectRatio ? { aspectRatio: image.aspectRatio } : undefined}>
          <Image alt={image.alt} fill sizes={sizes} src={image.src} style={{ objectFit }} />
        </span>
        {image.caption && <span className="photo-card-caption">{image.caption}</span>}
      </button>)}
    </div>
    <dialog aria-label={selected?.alt ?? label} className="photo-lightbox" onCancel={() => setSelectedIndex(null)} onClose={() => setSelectedIndex(null)} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }} ref={dialogRef}>
      {selected && <>
        <header className="photo-lightbox-header">
          <div className="photo-lightbox-heading">
            <p className="label">{label}</p>
            <h2>{selected.caption ?? selected.alt}</h2>
          </div>
          <div className="photo-lightbox-actions">
            <span aria-live="polite" className="photo-lightbox-count">{displayedIndex + 1} <span>/</span> {images.length}</span>
            <button aria-label="Close image viewer" className="photo-lightbox-close" onClick={() => dialogRef.current?.close()} type="button"><X aria-hidden size={20} /></button>
          </div>
        </header>
        <div className="photo-lightbox-stage">
          <Image alt={selected.alt} fill sizes="(max-width: 760px) 94vw, 90vw" src={selected.src} style={{ objectFit: "contain" }} />
          {images.length > 1 && <>
            <button aria-label="Previous image" className="photo-lightbox-nav photo-lightbox-previous" onClick={showPrevious} type="button"><ChevronLeft aria-hidden size={24} /></button>
            <button aria-label="Next image" className="photo-lightbox-nav photo-lightbox-next" onClick={showNext} type="button"><ChevronRight aria-hidden size={24} /></button>
          </>}
        </div>
        <footer className="photo-lightbox-footer">
          <span>{selected.alt}</span>
          {images.length > 1 && <span className="photo-lightbox-hint">Arrow keys browse, Esc closes</span>}
        </footer>
      </>}
    </dialog>
  </>;
}
