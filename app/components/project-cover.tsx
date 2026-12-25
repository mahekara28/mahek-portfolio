"use client";

import { type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type CoverProps = {
  href: string;
  label: string;
  action: string;
  children: ReactNode;
};

function followPointer(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cover = event.currentTarget;
  const rect = cover.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  cover.style.setProperty("--light-x", x * 100 + "%");
  cover.style.setProperty("--light-y", y * 100 + "%");
  cover.style.setProperty("--tilt-x", (0.5 - y) * 6 + "deg");
  cover.style.setProperty("--tilt-y", (x - 0.5) * 7 + "deg");
}

export function ProjectCover({ href, label, action, children }: CoverProps) {
  return (
    <a className="md-project-cover" href={href} aria-label={label}
      target="_blank" rel="noreferrer" onPointerMove={followPointer}>
      {children}
      <span className="md-cover-action" aria-hidden="true">{action}<ArrowUpRight size={15} /></span>
    </a>
  );
}
