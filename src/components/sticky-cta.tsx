"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Arrow } from "./icons";

/** On phones, a small booking bar that appears after the first screen so the main action is always one tap away. */
export function StickyCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 420;
      setShow(window.scrollY > 700 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (pathname.replace(/\/$/, "") === "/contact") return null;
  return (
    <div className={`fixed inset-x-3 bottom-3 z-30 lg:hidden transition duration-300 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`} aria-hidden={!show}>
      <Link href="/contact" tabIndex={show ? 0 : -1} className="flex items-center justify-between rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-on-primary shadow-[var(--shadow)]">
        Book a consultation <Arrow className="h-4 w-4" />
      </Link>
    </div>
  );
}
