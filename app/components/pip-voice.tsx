"use client";

import { createContext, useCallback, useRef, type ReactNode } from "react";

export const PipVoice = createContext<() => void>(() => {});
const voice = "/audio/pip-hi.wav";

// Keep a single player alive across folder changes so a greeting can finish.
export function PipVoiceProvider({ children }: { children: ReactNode }) {
  const player = useRef<HTMLAudioElement>(null);

  const sayHi = useCallback(() => {
    const clip = player.current;
    if (!clip) return;
    // WebKit on Windows can play a preloaded WAV before the intro ends.
    // Attach the source on the first wave and reuse it on subsequent taps.
    if (!clip.hasAttribute("src")) clip.src = voice;
    else if (clip.currentTime > 0) clip.currentTime = 0;
    void clip.play().catch(error => {
      if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
        console.warn("Pip’s greeting could not play.", error);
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
