/**
 * Font styles: Plus Jakarta Sans everywhere for a clean, modern look.
 * Pure data, no imports, so node tests can load it.
 */

export const FONT_STYLES = ['clean', 'retro', 'mono'] as const;
export type FontStyleName = (typeof FONT_STYLES)[number];
export const DEFAULT_FONT_STYLE: FontStyleName = 'clean';

/** Names the fonts are registered under (app.json expo-font loads one file per name). */
export const FONT_NAMES = {
  jakarta: 'PlusJakartaSans',
  jakartaMedium: 'PlusJakartaSansMedium',
  jakartaSemiBold: 'PlusJakartaSansSemiBold',
  jakartaBold: 'PlusJakartaSansBold',
  jakartaExtraBold: 'PlusJakartaSansExtraBold',
  // Aliases kept so any legacy reference resolves cleanly to Plus Jakarta Sans
  silkscreen: 'PlusJakartaSansExtraBold',
  spaceMono: 'PlusJakartaSansMedium',
  spaceMonoBold: 'PlusJakartaSansBold',
  inter: 'PlusJakartaSans',
  interMedium: 'PlusJakartaSansMedium',
  interSemiBold: 'PlusJakartaSansSemiBold',
  interBold: 'PlusJakartaSansBold',
  interExtraBold: 'PlusJakartaSansExtraBold',
} as const;

export const FONT_SLOTS = ['brand', 'heading', 'mono', 'monoBold', 'body', 'bodyStrong'] as const;
export type FontSlot = (typeof FONT_SLOTS)[number];

const N = FONT_NAMES;

const JAKARTA_MAP: Record<FontSlot, string> = {
  brand: N.jakartaExtraBold,
  heading: N.jakartaBold,
  mono: N.jakartaMedium,
  monoBold: N.jakartaSemiBold,
  body: N.jakarta,
  bodyStrong: N.jakartaSemiBold,
};

export const fontFamilies: Record<FontStyleName, Record<FontSlot, string>> = {
  clean: JAKARTA_MAP,
  retro: JAKARTA_MAP,
  mono: JAKARTA_MAP,
};

/**
 * Glyph advance as a share of the font size, for sizing fixed-width value slots.
 */
export const slotAdvance: Record<FontStyleName, number> = { clean: 0.6, retro: 0.6, mono: 0.6 };

/** Any stored or unknown value becomes a valid style. */
export function resolveFontStyle(raw: unknown): FontStyleName {
  return (FONT_STYLES as readonly unknown[]).includes(raw) ? (raw as FontStyleName) : DEFAULT_FONT_STYLE;
}
