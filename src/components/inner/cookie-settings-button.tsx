"use client";

export function CookieSettingsButton() {
  return (
    <button onClick={() => window.dispatchEvent(new Event("shx:cookie-settings"))} className="rounded-full border border-sky/40 px-4 py-2 text-sm font-semibold text-sky hover:bg-electric hover:text-white">
      Change cookie preferences
    </button>
  );
}
