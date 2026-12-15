/**
 * Browser-chrome theme colours for the viewport meta. These must match
 * `--background` in src/app/globals.css (light #ffffff, dark #0f0e0e);
 * metadata/viewport values are generated at build time in TS, so this is
 * the single TS-side home for the pair.
 */
export const themeColors = {
  light: "#ffffff",
  dark: "#0f0e0e",
} as const;
