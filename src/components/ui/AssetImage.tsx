"use client";

import Image from "next/image";
import { useState } from "react";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";

type AssetImageProps = {
  src?: string;
  alt: string;
  label: string;
  className?: string;
  objectFit?: "contain" | "cover";
};

export function AssetImage({ src, alt, label, className = "", objectFit = "cover" }: AssetImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  return <div className={`asset-frame ${className}`}>
    {!src || failedSource === src ? <PlaceholderArt label={label} /> : <picture>
      <Image alt={alt} fill onError={() => setFailedSource(src)} sizes="(max-width: 760px) 100vw, 50vw" src={src} style={{ objectFit }} />
    </picture>}
  </div>;
}
