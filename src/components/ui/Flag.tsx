type FlagCode = "de" | "ru" | "in" | "cn";

function star(cx: number, cy: number, r: number, rotate = 0) {
  return Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? r : r * 0.382;
    const angle = ((i * 36 - 90 + rotate) * Math.PI) / 180;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

const flags: Record<FlagCode, React.ReactNode> = {
  de: <><rect fill="#000" height="6.67" width="30" /><rect fill="#dd0000" height="6.67" width="30" y="6.67" /><rect fill="#ffce00" height="6.66" width="30" y="13.34" /></>,
  ru: <><rect fill="#fff" height="6.67" width="30" /><rect fill="#0039a6" height="6.67" width="30" y="6.67" /><rect fill="#d52b1e" height="6.66" width="30" y="13.34" /></>,
  in: <><rect fill="#ff9933" height="6.67" width="30" /><rect fill="#fff" height="6.67" width="30" y="6.67" /><rect fill="#138808" height="6.66" width="30" y="13.34" /><circle cx="15" cy="10" fill="none" r="2.4" stroke="#000080" strokeWidth="0.7" /><circle cx="15" cy="10" fill="#000080" r="0.6" /></>,
  cn: <><rect fill="#de2910" height="20" width="30" /><polygon fill="#ffde00" points={star(5, 5, 3)} /><polygon fill="#ffde00" points={star(10, 2, 1, 23)} /><polygon fill="#ffde00" points={star(12, 4, 1, 45)} /><polygon fill="#ffde00" points={star(12, 7, 1, 70)} /><polygon fill="#ffde00" points={star(10, 9, 1, 20)} /></>,
};

export function Flag({ code, className = "" }: { code: FlagCode; className?: string }) {
  return <svg aria-hidden="true" className={`flag ${className}`} focusable="false" viewBox="0 0 30 20">{flags[code]}</svg>;
}

export type { FlagCode };
