"use client";

/**
 * Short two-note chime for new chat messages, generated with Web Audio (no file to download).
 * Browsers only allow sound after the visitor has interacted with the page, so the
 * AudioContext is created/unlocked on the first click, tap or key press.
 */
let ctx: AudioContext | null = null;
let armed = false;

function context() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

export function armChatSound() {
  if (armed || typeof window === "undefined") return;
  armed = true;
  const unlock = () => {
    const c = context();
    if (c && c.state === "suspended") c.resume().catch(() => {});
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("keydown", unlock);
  };
  window.addEventListener("pointerdown", unlock);
  window.addEventListener("keydown", unlock);
}

export function playChime() {
  try {
    if (localStorage.getItem("shx_chat_mute") === "1") return;
  } catch {}
  const c = context();
  if (!c || c.state !== "running") return;
  const now = c.currentTime;
  const notes = [
    { f: 880, t: 0 },
    { f: 1318.5, t: 0.13 },
  ];
  for (const n of notes) {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.value = n.f;
    gain.gain.setValueAtTime(0.0001, now + n.t);
    gain.gain.exponentialRampToValueAtTime(0.25, now + n.t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + 0.45);
    osc.connect(gain).connect(c.destination);
    osc.start(now + n.t);
    osc.stop(now + n.t + 0.5);
  }
}

export const isMuted = () => {
  try {
    return localStorage.getItem("shx_chat_mute") === "1";
  } catch {
    return false;
  }
};
export const setMuted = (m: boolean) => {
  try {
    if (m) localStorage.setItem("shx_chat_mute", "1");
    else localStorage.removeItem("shx_chat_mute");
  } catch {}
};

/** Flash "(1) New message" in the browser tab title until the page is focused. */
let flashTimer: ReturnType<typeof setInterval> | null = null;
export function flashTitle(text = "💬 New message") {
  if (typeof document === "undefined" || document.hasFocus() || flashTimer) return;
  const original = document.title;
  let on = false;
  flashTimer = setInterval(() => {
    document.title = on ? original : text;
    on = !on;
  }, 1200);
  const stop = () => {
    if (flashTimer) clearInterval(flashTimer);
    flashTimer = null;
    document.title = original;
    window.removeEventListener("focus", stop);
  };
  window.addEventListener("focus", stop);
}
