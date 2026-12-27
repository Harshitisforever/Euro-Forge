"use client";

import dynamic from "next/dynamic";
import { Maximize2, RotateCcw } from "lucide-react";
import { Component, Suspense, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { AssetImage } from "@/components/ui/AssetImage";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";

const ViewerCanvas = dynamic(() => import("@/components/three/ViewerCanvas").then((module) => module.ViewerCanvas), { ssr: false });

class ViewerErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error("Could not load the product 3D model.", error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function Product3DViewer({ modelUrl, imageUrl, mobileImageUrl, imageFit = "cover", label, modelScale, modelRotation, modelVariant, transparent = false, autoRotate = false, enableZoom = true, showControls = true, viewerClassName = "" }: {
  modelUrl?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
  imageFit?: "contain" | "cover";
  label: string;
  modelScale?: number;
  modelRotation?: [number, number, number];
  modelVariant?: string;
  transparent?: boolean;
  autoRotate?: boolean;
  enableZoom?: boolean;
  showControls?: boolean;
  viewerClassName?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [resetToken, setResetToken] = useState(0);
  if (!modelUrl) return imageUrl
    ? <AssetImage alt={label} label={`${label} — photo coming soon`} mobileSrc={mobileImageUrl} objectFit={imageFit} src={imageUrl} />
    : <PlaceholderArt label={`${label} — photo coming soon`} />;

  return <div className={`viewer-shell ${viewerClassName}`} ref={container}>
    <ViewerErrorBoundary fallback={imageUrl
      ? <AssetImage alt={label} label={`${label} — 3D view could not load`} objectFit={imageFit} src={imageUrl} />
      : <PlaceholderArt label={`${label} — 3D view could not load`} />}>
      <Suspense fallback={<div className="placeholder-art"><span className="placeholder-copy">Loading approved 3D model…</span></div>}>
        <ViewerCanvas autoRotate={autoRotate} enableZoom={enableZoom} modelRotation={modelRotation} modelScale={modelScale} modelUrl={modelUrl} modelVariant={modelVariant} resetToken={resetToken} transparent={transparent} />
      </Suspense>
    </ViewerErrorBoundary>
    {showControls && <div className="viewer-controls">
      <button aria-label="Reset model view" className="btn" onClick={() => setResetToken((token) => token + 1)} type="button"><RotateCcw size={15} /></button>
      <button aria-label="View model fullscreen" className="btn" onClick={() => container.current?.requestFullscreen()} type="button"><Maximize2 size={15} /></button>
    </div>}
  </div>;
}
