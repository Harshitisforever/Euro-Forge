"use client";

import Image from "next/image";
import { useState } from "react";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";

type AssetImageProps = {
  src?: string;
  alt: string;
  label: string;
  mobileSrc?: string;
  className?: string;
  objectFit?: "contain" | "cover";
};

export function AssetImage({ src, alt, label, mobileSrc, className = "", objectFit = "cover" }: AssetImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  return <div className={`asset-frame ${className}`}>
    {!src || failedSource === src ? <PlaceholderArt label={label} /> : <picture>
      {mobileSrc && <source media="(max-width: 760px)" srcSet={mobileSrc} />}
      <Image alt={alt} fill onError={() => setFailedSource(src)} sizes="(max-width: 760px) 100vw, 50vw" src={src} style={{ objectFit }} />
    </picture>}
  </div>;
}
