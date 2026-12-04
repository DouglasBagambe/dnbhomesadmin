"use client";

import Image from "next/image";

export function BrandMotion({ startup = false }: { startup?: boolean }) {
  const artwork = startup ? "homes-startup-lockup" : "homes-loader";
  return <span className="brand-motion" aria-hidden="true">
    {(["light", "dark"] as const).map(theme => {
      const poster = `/brand/${artwork}-${theme}-poster.png`;
      return <picture className={`motion-on-${theme}`} key={theme}>
        <source media="(prefers-reduced-motion: reduce)" srcSet={poster} />
        <Image src={`/brand/${artwork}-${theme}.gif`} width={startup ? 480 : 320} height={startup ? 480 : 320} alt="" unoptimized loading="eager"
          onError={event => { if (!event.currentTarget.src.endsWith(poster)) event.currentTarget.src = poster; }} />
      </picture>;
    })}
  </span>;
}

export function BrandLoading({ label = "Loading", inline = false }: { label?: string; inline?: boolean }) {
  return <span className={`brand-loading${inline ? " brand-loading-inline" : ""}`} role="status" aria-label={label}>
    <BrandMotion />
  </span>;
}
