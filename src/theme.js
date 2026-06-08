// theme.js — color + font tokens, with light/dark palettes and a theme context.
//
// Every screen reads its palette through `useTheme()` (returns the active
// palette as `C`), so the same `C.navy`, `C.g100`, … keys resolve to light or
// dark values without touching call sites. Brand accents (purple/blue/etc.)
// stay constant across modes; only the neutral scale, surfaces and primary
// text (`navy`) flip. Dark mode uses pure-black backgrounds so OLED pixels
// switch off for that premium look.
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ACCENTS = {
  purple: '#6518f8', purple900: '#4a0ec0',
  magenta: '#d500cf', blue: '#008aff',
  success: '#00c48c', warning: '#ffab00', error: '#ff3b30',
  white: '#fff',
};

export const lightTheme = {
  mode: 'light', ...ACCENTS,
  navy: '#05054f', navy50: '#f4f4fa', navy100: '#e8e8f5',
  purple100: '#ede5ff', purple50: '#f7f3ff', info100: '#e0f0ff',
  success100: '#e0f8ef', warning100: '#fff4d6', error100: '#ffe5e3',
  g50: '#f8f8fa', g100: '#f2f2f5', g200: '#e5e5eb', g300: '#d1d1d8',
  g400: '#aeaeb5', g500: '#8e8e95', g600: '#636369', g700: '#48484f', g950: '#0d0d12',
  bg: '#fff', surface: '#fff', surfaceAlt: '#f8f8fa', inkSurface: '#05054f',
};

export const darkTheme = {
  mode: 'dark', ...ACCENTS,
  navy: '#eef0ff',         // primary text → near-white
  navy50: '#14141d', navy100: '#1b1b27',
  purple100: '#241a45', purple50: '#181030', info100: '#0c2034',
  success100: '#08231a', warning100: '#241d09', error100: '#2a1212',
  g50: '#000000', g100: '#17171f', g200: '#262630', g300: '#34343f',
  g400: '#6f6f7a', g500: '#9b9ba5', g600: '#bcbcc6', g700: '#d8d8df', g950: '#f3f3f8',
  bg: '#000000', surface: '#101019', surfaceAlt: '#000000', inkSurface: '#16162c',
};

// `C` is a single MUTABLE palette object shared by every `import { C }` call
// site (≈600 references) and by `useTheme()`. Switching mode mutates it in
// place and re-renders the tree, so all colors flip without per-component
// refactors and without unmounting (state — nav stack, scroll, inputs — is
// preserved). `mode` lives in context; components that must react to the
// switch (the shell, header, the memoized tab pages) subscribe via the hooks.
export const C = { ...lightTheme };
function applyMode(mode) { Object.assign(C, mode === 'dark' ? darkTheme : lightTheme); }

const ThemeContext = createContext({ mode: 'light', setMode: () => {} });

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState('light');
  const setMode = useCallback((m) => { applyMode(m); setModeState(m); }, []);
  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
// Subscribe to mode changes (so the caller re-renders) and return the live palette.
export function useTheme() { useContext(ThemeContext); return C; }
export function useThemeMode() { return useContext(ThemeContext); }

export const FONT = {
  body: 'Satoshi',
  disp: 'ClashDisplay',
  mono: 'SpaceGrotesk',
};

export const money = (n, dec = 2) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

export const pct = (n) => Number(n).toFixed(2) + '%';
