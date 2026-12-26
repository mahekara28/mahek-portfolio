"use client";

import { createContext, useCallback, useRef, type ReactNode } from "react";

type Greeting = "intro" | "retry" | "tap";
export const PipVoice = createContext<(reason: Greeting) => void>(() => {});
const voice = "/audio/pip-hi.wav";

// Only the Windows preview advertises an audio companion. A regular Next
// server and the deployed site use the browser player exclusively.
async function previewSound(action: "hi" | "stop") {
  const response = await fetch("/__preview/pip", {
    method: "POST", mode: "same-origin", redirect: "error", referrerPolicy: "origin",
    headers: { "X-Pip-Preview": action },
  });
  if (!response.ok) throw new Error("Local audio unavailable");
}

// Keep a single player alive across folder changes so a greeting can finish.
export function PipVoiceProvider({ children }: { children: ReactNode }) {
  const player = useRef<HTMLAudioElement>(null);
  const localIntro = useRef(false);
  const blocked = useRef(false);

  const sayHi = useCallback((reason: Greeting) => {
    const clip = player.current;
    if (!clip || (reason === "retry" && !blocked.current)) return;
    blocked.current = false;
    if (reason === "tap" && localIntro.current) {
      localIntro.current = false;
      void previewSound("stop").catch(() => {});
    }
    // WebKit on Windows can play a preloaded WAV before the intro ends.
    // Attach the source on the first wave and reuse it on subsequent taps.
    if (!clip.hasAttribute("src")) clip.src = voice;
    else if (clip.currentTime > 0) clip.currentTime = 0;
    void clip.play().catch(async error => {
      if (error.name === "AbortError") return;
      if (error.name !== "NotAllowedError") return console.warn("Pip’s greeting could not play.", error);
      if (reason !== "intro" || window.top !== window) return;
      blocked.current = true;
      if (!["http://127.0.0.1:3157", "http://localhost:3157"].includes(location.origin)) return;
      console.info("Pip’s intro audio was blocked by the browser.", error.name, error.message);
      try {
        const info = await fetch(voice, { method: "HEAD", cache: "no-store", mode: "same-origin" });
        if (info.headers.get("X-Pip-Preview") !== "windows" || !blocked.current || document.hidden) return;
        blocked.current = false;
        localIntro.current = true;
        await previewSound("hi");
        window.setTimeout(() => { localIntro.current = false; }, 650);
        console.info("Pip’s greeting started on the local Windows preview.");
      } catch (previewError) {
        localIntro.current = false;
        blocked.current = true;
        console.warn("Pip’s Windows preview was unavailable.", previewError);
      }
    });
  }, []);

  return (
    <PipVoice.Provider value={sayHi}>
      <audio ref={player} preload="none" aria-hidden="true" />
      {children}
    </PipVoice.Provider>
  );
}
