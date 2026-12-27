export function PlaceholderArt({ label = "Photo coming soon", className = "" }: { label?: string; className?: string }) {
  return <div aria-label={`Image placeholder: ${label}`} className={`placeholder-art ${className}`} role="img">
    <div className="placeholder-copy"><span aria-hidden className="placeholder-mark">EF</span>{label}</div>
  </div>;
}
