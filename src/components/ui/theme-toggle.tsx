"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Light/dark switch. Holds no React state: the mode lives in `data-mode` on
 * <html>, set before first paint by the inline script in layout.tsx, and CSS
 * picks which label to show. That way the server markup is right in both modes.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.mode === "dark" ? "light" : "dark";
    root.dataset.mode = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the switch still works for this page view.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded border border-border-strong px-2.5 font-mono text-xs text-foreground-2 transition-colors hover:border-brand hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Moon className="size-3.5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-3.5 dark:block" aria-hidden="true" />
      <span className="sr-only">Switch to </span>
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
      <span className="sr-only"> theme</span>
    </button>
  );
}
