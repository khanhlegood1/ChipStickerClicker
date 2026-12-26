/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { GeneratedSticker } from '../types/sticker';
import { rasterizeDieCutSticker } from '../utils/stickerRasterizer';

/**
 * Chip's sticker inventory (game9k.com/chip/garage, /chip/station, /chip/family):
 * a fixed library of die-cut stickers drawn from Chip's own item sets. Unlike the
 * Gemini-generated stickers, these are ready-made — pick one and preview-print it
 * onto Chip's Laptop, Phone or Box. Each SVG is rasterized to a transparent PNG
 * with a die-cut white vinyl border, the same treatment as a generated sticker.
 */
export type ChipInventoryCategory = 'garage' | 'station' | 'family';

export interface ChipInventoryItem {
  id: string;
  title: string;
  category: ChipInventoryCategory;
  prompt: string;
  /** 512×512 SVG markup, transparent background, illustration centered. */
  svg: string;
}

const CATEGORY_LABELS: Record<ChipInventoryCategory, string> = {
  garage: 'Garage',
  station: 'Station',
  family: 'Family',
};

export const CHIP_INVENTORY_CATEGORIES: ChipInventoryCategory[] = [
  'garage',
  'station',
  'family',
];

export function chipCategoryLabel(category: ChipInventoryCategory): string {
  return CATEGORY_LABELS[category];
}

const SVG_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">';
const SVG_CLOSE = '</svg>';

const ITEM_SVG: Record<string, string> = {
  'chip-car': `${SVG_OPEN}
  <g>
    <rect x="120" y="210" width="272" height="96" rx="34" fill="#E63329"/>
    <path d="M150 210 q40 -78 110 -78 q70 0 110 78 Z" fill="#FF6B5E"/>
    <rect x="186" y="176" width="140" height="58" rx="18" fill="#3FD8E0" opacity="0.92"/>
    <circle cx="180" cy="318" r="34" fill="#141414"/>
    <circle cx="180" cy="318" r="15" fill="#3a3a3a"/>
    <circle cx="344" cy="318" r="34" fill="#141414"/>
    <circle cx="344" cy="318" r="15" fill="#3a3a3a"/>
    <rect x="376" y="248" width="16" height="20" rx="5" fill="#FFCE1B"/>
    <rect x="120" y="248" width="14" height="16" rx="5" fill="#FFCE1B" opacity="0.8"/>
  </g>${SVG_CLOSE}`,

  'chip-scooter': `${SVG_OPEN}
  <g>
    <rect x="150" y="300" width="212" height="34" rx="17" fill="#9CE023"/>
    <path d="M256 300 L256 180 q0 -22 22 -22 q22 0 22 22 L300 300" fill="none" stroke="#3a7d12" stroke-width="18" stroke-linecap="round"/>
    <rect x="286" y="150" width="70" height="20" rx="10" fill="#3a7d12"/>
    <circle cx="200" cy="338" r="34" fill="#141414"/>
    <circle cx="200" cy="338" r="14" fill="#3a3a3a"/>
    <circle cx="330" cy="338" r="22" fill="#141414"/>
    <circle cx="330" cy="338" r="9" fill="#3a3a3a"/>
  </g>${SVG_CLOSE}`,

  'chip-bike': `${SVG_OPEN}
  <g fill="none" stroke="#1E5EFF" stroke-width="16" stroke-linecap="round">
    <circle cx="168" cy="330" r="78"/>
    <circle cx="348" cy="330" r="78"/>
    <path d="M168 330 L262 210 L348 330 M262 210 L296 168 M262 210 L232 170"/>
  </g>
  <g fill="#141414">
    <circle cx="168" cy="330" r="14"/>
    <circle cx="348" cy="330" r="14"/>
  </g>
  <path d="M296 168 q14 -10 28 0" fill="none" stroke="#141414" stroke-width="14" stroke-linecap="round"/>
  <ellipse cx="250" cy="200" rx="26" ry="14" fill="#141414"/>
  ${SVG_CLOSE}`,

  'chip-rocket': `${SVG_OPEN}
  <g>
    <path d="M256 96 q64 0 64 96 L320 360 L192 360 L192 192 q0 -96 64 -96 Z" fill="#F7F3E9"/>
    <circle cx="256" cy="210" r="30" fill="#3FD8E0"/>
    <circle cx="256" cy="210" r="18" fill="#141414"/>
    <path d="M192 300 L150 372 L192 360 Z" fill="#E63329"/>
    <path d="M320 300 L362 372 L320 360 Z" fill="#E63329"/>
    <path d="M230 360 q26 40 52 0 Z" fill="#FF6B1A"/>
    <path d="M238 360 q18 28 36 0 Z" fill="#FFCE1B"/>
  </g>${SVG_CLOSE}`,

  'chip-satellite': `${SVG_OPEN}
  <g>
    <rect x="216" y="226" width="80" height="60" rx="10" fill="#6E35E8"/>
    <rect x="228" y="240" width="56" height="32" rx="6" fill="#3FD8E0"/>
    <rect x="120" y="232" width="84" height="48" rx="8" fill="#1E5EFF"/>
    <rect x="308" y="232" width="84" height="48" rx="8" fill="#1E5EFF"/>
    <rect x="248" y="186" width="16" height="40" fill="#9CE023"/>
    <circle cx="256" cy="178" r="12" fill="#FFCE1B"/>
    <rect x="240" y="286" width="32" height="14" rx="5" fill="#9CE023"/>
    <line x1="150" y1="226" x2="168" y2="246" stroke="#141414" stroke-width="6"/>
    <line x1="396" y1="226" x2="378" y2="246" stroke="#141414" stroke-width="6"/>
  </g>${SVG_CLOSE}`,

  'chip-planet': `${SVG_OPEN}
  <g>
    <ellipse cx="256" cy="256" rx="186" ry="60" fill="none" stroke="#6E35E8" stroke-width="20" opacity="0.85" transform="rotate(-18 256 256)"/>
    <circle cx="256" cy="256" r="120" fill="#6E35E8"/>
    <circle cx="214" cy="220" r="26" fill="#3FD8E0" opacity="0.55"/>
    <circle cx="290" cy="290" r="34" fill="#FF6B5E" opacity="0.5"/>
    <circle cx="320" cy="200" r="12" fill="#141414" opacity="0.25"/>
  </g>${SVG_CLOSE}`,

  'chip-tree': `${SVG_OPEN}
  <g>
    <rect x="238" y="270" width="48" height="120" rx="10" fill="#8a5a2b"/>
    <circle cx="256" cy="180" r="78" fill="#3a7d12"/>
    <circle cx="196" cy="220" r="56" fill="#9CE023"/>
    <circle cx="316" cy="220" r="56" fill="#9CE023"/>
    <circle cx="256" cy="250" r="60" fill="#2f6b10"/>
  </g>${SVG_CLOSE}`,

  'chip-home': `${SVG_OPEN}
  <g>
    <path d="M168 268 L256 150 L344 268 Z" fill="#E63329"/>
    <rect x="196" y="268" width="120" height="120" fill="#F7C948"/>
    <rect x="236" y="320" width="44" height="68" fill="#8a5a2b"/>
    <rect x="212" y="296" width="30" height="30" fill="#3FD8E0"/>
    <rect x="274" y="296" width="30" height="30" fill="#3FD8E0"/>
    <circle cx="262" cy="356" r="5" fill="#FFCE1B"/>
  </g>${SVG_CLOSE}`,

  'chip-heart': `${SVG_OPEN}
  <g>
    <path d="M256 372 C120 286 120 170 200 150 C232 138 256 168 256 188 C256 168 280 138 312 150 C392 170 392 286 256 372 Z" fill="#FA8FC5"/>
    <path d="M256 372 C160 300 160 210 214 196 C236 186 250 204 256 216 C262 204 276 186 298 196 C352 210 352 300 256 372 Z" fill="#ffffff" opacity="0.45"/>
  </g>${SVG_CLOSE}`,
};

export const CHIP_INVENTORY_ITEMS: ChipInventoryItem[] = [
  {
    id: 'chip-car',
    title: "Chip's Car",
    category: 'garage',
    prompt: "Chip's garage car sticker",
    svg: ITEM_SVG['chip-car'],
  },
  {
    id: 'chip-scooter',
    title: "Chip's Scooter",
    category: 'garage',
    prompt: "Chip's garage scooter sticker",
    svg: ITEM_SVG['chip-scooter'],
  },
  {
    id: 'chip-bike',
    title: "Chip's Bike",
    category: 'garage',
    prompt: "Chip's garage bike sticker",
    svg: ITEM_SVG['chip-bike'],
  },
  {
    id: 'chip-rocket',
    title: 'Rocket',
    category: 'station',
    prompt: 'Chip station rocket sticker',
    svg: ITEM_SVG['chip-rocket'],
  },
  {
    id: 'chip-satellite',
    title: 'Satellite',
    category: 'station',
    prompt: 'Chip station satellite sticker',
    svg: ITEM_SVG['chip-satellite'],
  },
  {
    id: 'chip-planet',
    title: 'Planet',
    category: 'station',
    prompt: 'Chip station planet sticker',
    svg: ITEM_SVG['chip-planet'],
  },
  {
    id: 'chip-tree',
    title: 'Family Tree',
    category: 'family',
    prompt: 'Chip family tree sticker',
    svg: ITEM_SVG['chip-tree'],
  },
  {
    id: 'chip-home',
    title: 'Home',
    category: 'family',
    prompt: 'Chip family home sticker',
    svg: ITEM_SVG['chip-home'],
  },
  {
    id: 'chip-heart',
    title: 'Heart',
    category: 'family',
    prompt: 'Chip family heart sticker',
    svg: ITEM_SVG['chip-heart'],
  },
];

/**
 * Rasterize every Chip inventory SVG into a ready-to-print die-cut sticker.
 * Runs in the browser (uses canvas); call once on mount and cache the result.
 */
export async function buildChipStickerInventory(): Promise<GeneratedSticker[]> {
  const baseTime = Date.now();
  return Promise.all(
    CHIP_INVENTORY_ITEMS.map((item, index) =>
      rasterizeDieCutSticker(item.svg, { shape: 'diecut' }).then((rasterized) => ({
        id: `chip-inv-${item.id}`,
        prompt: item.prompt,
        title: item.title,
        svg: item.svg,
        dataUrl: rasterized.dataUrl,
        aspectRatio: rasterized.aspectRatio,
        createdAt: baseTime + index,
      })),
    ),
  );
}
