// Fork: the terminal follows the app theme (lib/terminal-app-theme.ts).
import assert from "node:assert/strict";
import test from "node:test";
import { terminalAppXtermTheme } from "./terminal-app-theme.ts";

const ANSI_COLORS = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];

const DARK = {
  "--bg": "#1a1a1a",
  "--text": "#e8e8e8",
  "--accent": "#a4c2f4",
  "--bg-selected": "#383838",
  "--ansi-red": "#f87171",
  "--ansi-bright-red": "#fca5a5",
};

const LIGHT = {
  "--bg": "#ffffff",
  "--text": "#1a1a1a",
  "--accent": "#245bce",
  "--bg-selected": "#e8e8e8",
  "--ansi-red": "#cf222e",
  "--ansi-bright-red": "#a40e26",
};

test("the xterm palette reads the surfaces, text and cursor from the app theme's variables", () => {
  const theme = terminalAppXtermTheme((variable) => DARK[variable] ?? "");
  assert.equal(theme.background, "#1a1a1a");
  assert.equal(theme.foreground, "#e8e8e8");
  assert.equal(theme.cursor, "#a4c2f4");
  assert.equal(theme.cursorAccent, "#1a1a1a");
  assert.equal(theme.selectionBackground, "#383838");
  assert.equal(theme.selectionInactiveBackground, "#383838");
});

test("the 16 ANSI colors come from --ansi-* (light or dark by the app's scheme)", () => {
  const dark = terminalAppXtermTheme((variable) => DARK[variable] ?? "");
  const light = terminalAppXtermTheme((variable) => LIGHT[variable] ?? "");
  assert.equal(dark.red, "#f87171");
  assert.equal(dark.brightRed, "#fca5a5");
  assert.equal(light.red, "#cf222e");
  assert.equal(light.brightRed, "#a40e26");
  for (const name of ANSI_COLORS) {
    assert.ok(name in dark, `${name} must be set`);
    const bright = `bright${name[0].toUpperCase()}${name.slice(1)}`;
    assert.ok(bright in dark, `${bright} must be set`);
  }
});

test("variables are trimmed and missing ones leave the color unset", () => {
  const theme = terminalAppXtermTheme((variable) => (variable === "--bg" ? "  #101010  " : ""));
  assert.equal(theme.background, "#101010");
  assert.equal(theme.foreground, "");
});
