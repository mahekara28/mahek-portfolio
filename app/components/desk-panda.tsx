"use client";

import { useContext, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { PipVoice } from "./pip-voice";
import styles from "./desk-panda.module.css";

function Panda() {
  return (
    <svg className={styles.scene} viewBox="0 0 180 120" aria-hidden="true">
      <ellipse cx="90" cy="110" rx="68" ry="6" fill="#111410" opacity=".17" />
      <g fill="#94ad77">
        <path d="M42 107Q31 89 21 83Q22 100 42 107M40 106Q29 99 15 102Q26 110 40 106" />
        <path d="M134 106Q138 86 155 79Q151 96 134 106M139 107Q150 93 165 98Q154 107 139 107" />
      </g>
      <g stroke="#272a2a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path fill="#343738" d="M48 92Q47 59 86 55Q122 55 125 88C129 116 49 120 48 92Z" />
        <ellipse cx="86" cy="91" rx="27" ry="19" fill="#e9e6d9" />
        <ellipse cx="86" cy="92" rx="21" ry="14" fill="#fffdf2" stroke="none" />
        <g className={styles.head}>
          <g fill="#343738">
            <circle cx="50" cy="27" r="18" />
            <circle cx="122" cy="27" r="18" />
          </g>
          <path d="M39 25Q41 16 49 16M123 16Q131 16 133 25" fill="none" stroke="#575854" strokeWidth="4" />
          <path fill="#e1e0d4" d="M39 52C39 30 58 15 85 15S132 31 132 52C132 72 115 81 85 81S39 71 39 52Z" />
          <path fill="#fffcf0" stroke="none" d="M41 49C44 27 62 16 85 16C114 16 129 32 130 50C129 68 110 75 85 75C61 75 40 67 41 49Z" />
          <g fill="#343738" stroke="none">
            <ellipse cx="63" cy="49" rx="11.5" ry="15" transform="rotate(36 63 49)" />
            <ellipse cx="107" cy="49" rx="11.5" ry="15" transform="rotate(-36 107 49)" />
          </g>
          <g className={styles.eyes} stroke="none">
            {[66, 104].map(x => <g key={x}>
              <circle cx={x} cy="48" r="6.5" fill="#151818" />
              <circle cx={x - 1.5} cy="46.5" r="2.6" fill="#fffdf3" />
              <circle cx={x + 2} cy="50.5" r="1.1" fill="#fffdf3" />
            </g>)}
          </g>
          <path className={styles.happy} d="M60 50q5-8 11 0m28 0q5-8 11 0" fill="none" stroke="#fffdf3" />
          <g fill="#efa98d" opacity=".8" stroke="none">
            <ellipse cx="57" cy="62" rx="7" ry="3.4" />
            <ellipse cx="113" cy="62" rx="7" ry="3.4" />
          </g>
          <path fill="#282828" stroke="none" d="M80 56Q85 53 90 56Q91 59 85 62Q79 59 80 56" />
          <path className={styles.mouth} d="M85 60v3q-4 5-7 0m7 0q4 5 7 0" fill="none" strokeWidth="2" />
        </g>
        <g className={styles.paw}>
          <path fill="#343738" d="M68 94C69 104 52 101 49 93C44 80 39 70 49 67C60 62 66 80 68 94Z" />
          <g fill="#d8a292" stroke="none" transform="rotate(-18 54 78)">
            <ellipse cx="54" cy="81" rx="5" ry="4" />
            <circle cx="49" cy="75" r="1.8" /><circle cx="54" cy="73" r="2" /><circle cx="59" cy="75" r="1.8" />
          </g>
        </g>
        <g className={styles.bamboo}>
          <path d="m111 100 10-48" stroke="#456442" strokeWidth="7" />
          <path d="m111 100 10-48" stroke="#a3c77c" strokeWidth="4" />
          <path d="m115 65 6 1m-9 12 6 1m-9 12 6 1" stroke="#607d4d" />
          <path d="M118 69Q132 49 146 52Q137 69 118 69Z" fill="#90b36c" stroke="#66824a" strokeWidth="1.5" />
          <path d="M118 70Q132 64 150 74Q131 81 118 70Z" fill="#adc888" stroke="#66824a" strokeWidth="1.5" />
        </g>
        <path d="M128 89C125 94 109 97 105 90Q101 79 114 79Q128 74 128 89Z" fill="#343738" />
        <g fill="#343738">
          <ellipse cx="59" cy="103" rx="15" ry="10" transform="rotate(15 59 103)" />
          <ellipse cx="113" cy="103" rx="15" ry="10" transform="rotate(-15 113 103)" />
        </g>
        <path d="M49 101q2-6 8-5m50 4q6-5 12-2" fill="none" stroke="#535551" strokeWidth="3" />
      </g>
      <path className={styles.crumb} d="m86 68 4 1-2 4-4-1Zm8 3 3 2-2 3-3-2Z" fill="#83a361" />
    </svg>
  );
}

const duration = { welcome: 1600, hello: 540, munch: 1860 };
type AnimationState = { phase: "idle" | keyof typeof duration };

export function DeskPanda({ children }: { children: ReactNode }) {
  const [animation, setAnimation] = useState<AnimationState>({ phase: "idle" });
  const { phase } = animation;
  const sayHi = useContext(PipVoice);
  const eating = phase === "hello" || phase === "munch";

  useLayoutEffect(() => {
    if (!document.querySelector(".md-welcome")) return;
    const controller = new AbortController();
    const options = { once: true, signal: controller.signal };
    function wave() {
      if (document.hidden) document.addEventListener("visibilitychange", wave, options);
      else {
        // The intro finishes on its own. Speak as soon as Pip waves.
        setAnimation({ phase: "welcome" });
        sayHi("intro");
      }
    }
    window.addEventListener("mahek:desktop-ready", wave, options);
    return () => controller.abort();
  }, [sayHi]);

  useEffect(() => {
    if (phase !== "welcome") return;
    // Only retry a refused greeting while the initial "Hi!" is visible.
    // Pip and the portrait already handle their own clicks.
    function retry(event: MouseEvent | KeyboardEvent) {
      if (!event.isTrusted || document.hidden) return;
      if (event instanceof KeyboardEvent && (event.repeat || !["Tab", "Enter", " "].includes(event.key))) return;
      if (event.target instanceof Element && event.target.closest(".md-photo-print, [data-eating]")) return;
      sayHi("retry");
    }
    document.addEventListener("click", retry, true);
    document.addEventListener("keydown", retry, true);
    return () => {
      document.removeEventListener("click", retry, true);
      document.removeEventListener("keydown", retry, true);
    };
  }, [phase, sayHi]);

  useEffect(() => {
    const { phase } = animation;
    if (phase === "idle") return;
    const next = phase === "hello" ? "munch" : "idle";
    const timer = setTimeout(() => setAnimation({ phase: next }), duration[phase]);
    return () => clearTimeout(timer);
  }, [animation]);

  function feed() {
    // Restart the timer and the single voice even for closely spaced taps.
    setAnimation({ phase: "hello" });
    sayHi("tap");
  }

  return (
    <>
      <button className="md-photo-print" type="button" onClick={feed}
        aria-label="Feed Pip and hear a hello" title="Feed Pip and hear a hello">
        {children}
      </button>
      <button className={styles.panda} type="button" data-eating={eating} data-phase={phase}
        onClick={feed} aria-label="Feed Pip bamboo and hear a hello">
        <Panda />
        <span className={styles.feed} aria-hidden="true">
          {phase === "welcome" || phase === "hello" ? "Hi!" : eating ? "Yum!" : "Feed Pip"}
          <svg viewBox="0 0 58 25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 11C15 23 43 22 54 4M44 6Q48 6 55 3L54 13" />
          </svg>
        </span>
      </button>
    </>
  );
}
