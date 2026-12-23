"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode, PointerEvent } from "react";

function track(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  el.style.setProperty("--ry", `${((x / r.width) - 0.5) * 6}deg`);
  el.style.setProperty("--rx", `${(0.5 - y / r.height) * 5}deg`);
}

/** A card with a pointer-following spotlight and tilt. */
export function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`spot ${className}`} onPointerMove={track}>
      {children}
    </div>
  );
}

export function SpotLink({ className = "", ...rest }: ComponentProps<typeof Link>) {
  return <Link {...rest} className={`spot ${className}`} onPointerMove={track} />;
}
