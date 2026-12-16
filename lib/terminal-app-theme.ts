import type { ITheme } from "@xterm/xterm";

// Fork: the terminal follows the app theme instead of its own light/dark choice
// (lib/terminal-theme.ts and hooks/useTerminalTheme.ts stay untouched for rebases).

const ANSI_COLORS = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"] as const;

type TerminalColorReader = (variable: string) => string;

/**
 * The xterm palette for the app's current theme: surfaces, text and cursor
 * come from the theme's variables, the 16 ANSI colors from `--ansi-*`
 * (app/globals.css, light or dark by the app's scheme).
 */
export function terminalAppXtermTheme(read: TerminalColorReader): ITheme {
  const color = (variable: string) => read(variable).trim();
  const theme: ITheme = {
    background: color("--bg"),
    foreground: color("--text"),
    cursor: color("--accent"),
    cursorAccent: color("--bg"),
    selectionBackground: color("--bg-selected"),
    selectionInactiveBackground: color("--bg-selected"),
  };
  const palette = theme as Record<string, string | undefined>;
  for (const name of ANSI_COLORS) {
    palette[name] = color(`--ansi-${name}`);
    palette[`bright${name[0].toUpperCase()}${name.slice(1)}`] = color(`--ansi-bright-${name}`);
  }
  return theme;
}

/** Reads the palette off the themed root element (its CSS variables are live). */
export function readTerminalAppXtermTheme(element: Element = document.documentElement): ITheme {
  const style = getComputedStyle(element);
  return terminalAppXtermTheme((variable) => style.getPropertyValue(variable));
}
