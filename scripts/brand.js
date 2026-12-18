/*
 * Brand theming: one codebase, many sites.
 * Each site names its brand through page metadata (`brand`), usually set once
 * for the whole site in the DA /metadata sheet. The block code never changes.
 */
import { getMetadata, loadCSS } from './aem.js';

export const BRANDS = ['sunrise-power', 'tidewater-energy'];
export const DEFAULT_BRAND = 'sunrise-power';

export function getBrand() {
  const value = (getMetadata('brand') || '').trim().toLowerCase();
  return BRANDS.includes(value) ? value : DEFAULT_BRAND;
}

/**
 * Optional per-site token overrides. Set the `theme-sheet` metadata (site-wide, in the
 * DA /metadata sheet) to a path such as /theme.json. The sheet has columns `token`
 * and `value` (e.g. --color-accent, #ff0000). Only `--` custom properties are applied.
 */
async function applyThemeSheet() {
  const path = (getMetadata('theme-sheet') || '').trim();
  if (!path.startsWith('/')) return;
  try {
    const resp = await fetch(path);
    if (!resp.ok) return;
    const { data = [] } = await resp.json();
    data.forEach(({ token, value }) => {
      if (token && token.startsWith('--') && value) {
        document.documentElement.style.setProperty(token, value);
      }
    });
  } catch (e) {
    // keep the brand defaults
  }
}

/** Loads exactly one token file. Await this before the page is revealed. */
export async function applyBrand() {
  const brand = getBrand();
  document.documentElement.dataset.brand = brand;
  await loadCSS(`${window.hlx.codeBasePath}/styles/brands/${brand}.css`);
  await applyThemeSheet();
  return brand;
}
