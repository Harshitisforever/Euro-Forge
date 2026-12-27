"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { assets } from "@/data/assets";

export function Brand({ hasLogo }: { hasLogo: boolean }) {
  const [logoAvailable, setLogoAvailable] = useState(true);
  return <Link aria-label="Euro Forge home" className="brand" href="/">
    {hasLogo && logoAvailable
      ? <Image alt="" height={72} onError={() => setLogoAvailable(false)} src={assets.logo} width={104} />
      : <><span aria-hidden className="brand-mark">EF</span><span>EURO FORGE</span></>}
  </Link>;
}
