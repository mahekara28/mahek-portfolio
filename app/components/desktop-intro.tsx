"use client";

import { ArrowRight, Terminal } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { PixelFlower } from "./pixel-flower";

export function DesktopIntro() {
  const segment = useSelectedLayoutSegment();
  // The shared shell outlives folder navigation. Only a fresh visit to About
  // starts the sequence, including a deliberate reload of the homepage.
  const [playing, setPlaying] = useState(segment === null);
  const panel = useRef<HTMLButtonElement>(null);
  const finish = useCallback(() => {
    setPlaying(false);
    // Dispatch synchronously so a tap on "Skip intro" can play the greeting.
    window.dispatchEvent(new Event("mahek:desktop-ready"));
  }, []);

  useLayoutEffect(() => {
    const button = panel.current;
    if (!playing || !button) return;
    const controller = new AbortController();
    const { signal } = controller;
    function dismiss() {
      if (!signal.aborted) finish();
    }

    // Follow the actual CSS timeline, so a slow hydration, cancellation or
    // a mid-intro change to reduced motion cannot leave a blocking overlay.
    const slide = button.getAnimations().find(animation =>
      animation instanceof CSSAnimation && animation.animationName === "md-boot"
    );
    if (slide) slide.finished.then(dismiss, dismiss);
    else queueMicrotask(dismiss);

    // Measure the two stationary boxes, never the moving text. This keeps the
    // landing position accurate when fonts load or a phone changes orientation.
    const start = button.querySelector<HTMLElement>(".md-welcome-anchor");
    const end = button.parentElement?.querySelector<HTMLElement>(".md-signature");
    if (start && end && slide) {
      const measure = () => {
        const from = start.getBoundingClientRect();
        const to = end.getBoundingClientRect();
        if (!from.width || !to.width) return;
        const dx = to.left + to.width / 2 - from.left - from.width / 2;
        const dy = to.top + to.height / 2 - from.top - from.height / 2;
        button.style.setProperty("--landing-x", dx + "px");
        button.style.setProperty("--landing-y", dy + "px");
        button.style.setProperty("--landing-scale", String(to.width / from.width));
        button.dataset.aligned = "true";
      };
      const resize = new ResizeObserver(measure);
      [button, start, end].forEach(element => resize.observe(element));
      signal.addEventListener("abort", () => resize.disconnect());
      measure();
    }

    document.addEventListener("keydown", event => {
      if (event.key === "Tab") {
        dismiss();
      } else if (["Escape", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        dismiss();
      }
    }, { capture: true, signal });
    document.addEventListener("focusin", event => {
      if (event.target !== button) dismiss();
    }, { signal });
    return () => controller.abort();
  }, [playing, finish]);

  if (!playing || segment !== null) return null;

  return (
    <button ref={panel} type="button" className="md-welcome" aria-label="Skip intro" onClick={finish}>
      <span className="md-welcome-center" aria-hidden="true">
        <svg className="md-welcome-mark" viewBox="0 0 64 64">
          <PixelFlower />
        </svg>
        <span className="md-welcome-anchor">
          <span className="md-welcome-name">
            <span>Mahek</span>{" "}<span>Ara</span><span className="md-welcome-period" />
          </span>
        </span>
        <span className="md-welcome-role">
          <Terminal size={17} strokeWidth={2.5} />
          <span>AI &amp; developer tools</span>
        </span>
      </span>
      <span className="md-welcome-skip" aria-hidden="true">Skip intro <ArrowRight size={15} /></span>
    </button>
  );
}
