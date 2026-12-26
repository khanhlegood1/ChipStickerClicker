/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import type { GeneratedSticker } from '../types/sticker';
import {
  CHIP_INVENTORY_CATEGORIES,
  CHIP_INVENTORY_ITEMS,
  ChipInventoryCategory,
  chipCategoryLabel,
} from '../data/chipStickers';

// Map inventory item id -> category, derived from the data module so the bar
// stays in sync without importing the full item list here.
const CHIP_INVENTORY_ITEMS_MAP: Record<string, ChipInventoryCategory> = Object.fromEntries(
  CHIP_INVENTORY_ITEMS.map((item) => [item.id, item.category]),
);

interface ChipInventoryBarProps {
  stickers: GeneratedSticker[];
  isLoading: boolean;
  onStartDrag: (sticker: GeneratedSticker, clientX: number, clientY: number) => void;
}

/**
 * Chip's sticker inventory (game9k.com/chip/garage, /chip/station, /chip/family):
 * a fixed library of ready-made die-cut stickers. Pick one and drag it onto
 * Chip's Laptop, Phone or Box to preview printing it. The stickers are infinite —
 * picking one never consumes it.
 */
export const ChipInventoryBar: React.FC<ChipInventoryBarProps> = ({
  stickers,
  isLoading,
  onStartDrag,
}) => {
  const byCategory = (category: ChipInventoryCategory) =>
    stickers.filter((s) => {
      const id = s.id.replace(/^chip-inv-/, '');
      return CHIP_INVENTORY_CATEGORIES.includes(category) && CHIP_INVENTORY_ITEMS_MAP[id] === category;
    });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 text-xs text-zinc-500 px-3 py-2">
        <span className="inline-block w-3.5 h-3.5 border-2 border-zinc-300 border-t-[#9CE023] rounded-full animate-spin" />
        Loading Chip's sticker inventory…
      </div>
    );
  }

  if (stickers.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 px-1">
        <span className="text-[10px] font-bold tracking-wider text-[#141414] uppercase">
          Chip's Inventory
        </span>
        <span className="text-[10px] text-zinc-500">
          Drag a sticker onto {`Chip's Laptop / Phone / Box`} to preview the print
        </span>
      </div>
      <div className="flex flex-row items-stretch gap-3 overflow-x-auto pb-1">
        {CHIP_INVENTORY_CATEGORIES.map((category) => {
          const items = byCategory(category);
          if (items.length === 0) return null;
          return (
            <div
              key={category}
              className="flex flex-col gap-1 min-w-0 flex-1"
            >
              <span className="text-[10px] font-semibold tracking-wide text-zinc-500 uppercase">
                {chipCategoryLabel(category)}
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {items.map((sticker) => (
                  <button
                    key={sticker.id}
                    type="button"
                    title={`${sticker.title} — drag onto an object`}
                    aria-label={`Drag ${sticker.title} sticker`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      onStartDrag(sticker, e.clientX, e.clientY);
                    }}
                    className="shrink-0 w-[52px] h-[52px] rounded-lg border border-[#d4d4d8] bg-white flex items-center justify-center cursor-grab active:cursor-grabbing touch-none hover:border-[#9CE023] hover:scale-[1.04] transition-transform"
                  >
                    <img
                      src={sticker.dataUrl}
                      alt={sticker.title}
                      draggable={false}
                      className="w-[42px] h-[42px] object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

