"use client";

import { useCallback, useRef } from "react";

/** Pentatonic-ish frequencies cycled across the chips on hover/tap. */
export const TECH_NOTES = [
  261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880,
  1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093,
];

/** Lazily-created WebAudio blip; audio is a nice-to-have, never throws. */
export function useNoteSynth() {
  const audio = useRef<AudioContext | null>(null);

  return useCallback((frequency = 1000, duration = 0.045) => {
    try {
      if (!audio.current) {
        const Ctor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!Ctor) return;
        audio.current = new Ctor();
      }
      const ctx = audio.current;
      if (!ctx) return;
      if (ctx.state === "suspended") void ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, now);
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.8, now + duration);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3000, now);
      filter.Q.value = 0.7;

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    } catch {
      /* audio is a nice-to-have */
    }
  }, []);
}
