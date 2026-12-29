"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const SOUND_KEY = "manisa-click-sound";

function soundEnabled() {
  try {
    return window.localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
}

let audioContext: AudioContext | null = null;

function playSoftClick() {
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    audioContext ??= new AudioCtor();
    if (audioContext.state === "suspended") void audioContext.resume();

    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.045);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.032, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } catch {
    // Audio is optional; never block interaction.
  }
}

function spawnRipple(x: number, y: number) {
  const ripple = document.createElement("span");
  ripple.className = "click-ripple";
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  document.body.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  window.setTimeout(() => ripple.remove(), 700);
}

export function ClickFeedback() {
  useEffect(() => {
    const interactive = "a, button, [role='button'], summary";
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest(interactive)) return;
      if (soundEnabled()) playSoftClick();
      if (e.pointerType !== "touch") spawnRipple(e.clientX, e.clientY);
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}

export function SoundToggle() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setOn(soundEnabled()));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      window.localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage restrictions.
    }
    if (next) playSoftClick();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on ? "Mute click sound" : "Enable click sound"}
      aria-pressed={on}
      className="editorial-link inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-oxblood"
    >
      {on ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
      <span className="hidden sm:inline">Sound {on ? "On" : "Off"}</span>
    </button>
  );
}
