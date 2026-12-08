"use client";

import { useEffect, useRef } from "react";

const EMOJIS = [
  "😀", "😃", "😄", "😁", "😊", "🙂", "😉", "😍", "🤩", "😎",
  "🤔", "🙏", "👍", "👎", "👌", "👏", "🙌", "💪", "🤝", "👋",
  "🎉", "🔥", "✨", "⭐", "✅", "❌", "⚡", "🚀", "💡", "📈",
  "📅", "⏰", "📞", "💬", "📧", "📎", "📄", "💰", "💵", "❤️",
  "😅", "😂", "😢", "😮", "🙃", "😴", "🤖", "🛠️", "🎯", "🏆",
];

export function EmojiPicker({ onPick, onClose }: { onPick: (e: string) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && onClose();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("pointerdown", down);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("keydown", key);
    };
  }, [onClose]);
  return (
    <div ref={ref} role="dialog" aria-label="Emoji picker" className="absolute bottom-full left-0 z-20 mb-2 grid w-[264px] grid-cols-10 gap-0.5 rounded-2xl border border-line bg-navy-800 p-2 shadow-2xl shadow-black/50">
      {EMOJIS.map((e) => (
        <button key={e} type="button" onClick={() => onPick(e)} className="grid size-6 place-items-center rounded-md text-base hover:bg-white/10" aria-label={`Insert ${e}`}>
          {e}
        </button>
      ))}
    </div>
  );
}
