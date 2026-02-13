"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = storedTheme ? storedTheme === "dark" : prefersDark;

    document.documentElement.classList.toggle("dark", shouldUseDark);
    setIsDark(shouldUseDark);
  }, []);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      onClick={toggle}
      className="rounded-full border border-black/[0.10] bg-white/92 px-3 py-1.5 text-xs font-medium text-graphite-900 shadow-glass transition hover:border-brand-500/60 hover:text-brand-700 dark:border-white/[0.18] dark:bg-[#0f1822] dark:text-zinc-50 dark:hover:border-brand-400 dark:hover:text-brand-200"
      aria-label="Cambiar tema"
    >
      {isDark ? "Dark" : "Light"}
    </button>
  );
}
