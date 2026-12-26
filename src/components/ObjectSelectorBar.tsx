/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { OBJECT_SPECS, TargetObjectId } from '../types/sticker';

interface ObjectSelectorBarProps {
  activeObjectId: TargetObjectId;
  onSelectObject: (id: TargetObjectId) => void;
  stickerCounts: Record<TargetObjectId, number>;
}

/** All target objects, Chip's three first so the new feature sits up front. */
export const OBJECT_IDS: TargetObjectId[] = [
  'chip-laptop',
  'chip-phone',
  'chip-box',
  'chromebook',
  'pixel',
  'mouthguard',
];

const THUMB_CLASS =
  'w-[46px] h-[46px] sm:w-[62px] sm:h-[62px] object-contain pointer-events-none select-none';

const ChipLaptopThumb: React.FC = () => (
  <svg viewBox="0 0 64 64" className={THUMB_CLASS} aria-hidden="true">
    <rect x="10" y="40" width="44" height="14" rx="3" fill="#e6e8ed" stroke="#9aa0a6" strokeWidth="1.5" />
    <rect x="14" y="38" width="36" height="6" rx="2" fill="#ffffff" stroke="#9aa0a6" strokeWidth="1" />
    <path d="M10 40 L14 20 L50 20 L54 40 Z" fill="#ffffff" stroke="#9aa0a6" strokeWidth="1.5" />
    <rect x="18" y="24" width="28" height="12" rx="1.5" fill="#121317" />
    <path d="M12 40 L16 20" stroke="#9aa0a6" strokeWidth="1.5" />
  </svg>
);

const ChipPhoneThumb: React.FC = () => (
  <svg viewBox="0 0 64 64" className={THUMB_CLASS} aria-hidden="true">
    <rect x="22" y="6" width="20" height="52" rx="5" fill="#dad7d0" stroke="#9aa0a6" strokeWidth="1.5" />
    <rect x="25" y="12" width="14" height="38" rx="2" fill="#0f1013" />
    <circle cx="32" cy="46" r="2.4" fill="#162238" />
  </svg>
);

const ChipBoxThumb: React.FC = () => (
  <svg viewBox="0 0 64 64" className={THUMB_CLASS} aria-hidden="true">
    <path d="M12 24 L32 14 L52 24 L32 34 Z" fill="#d9b27a" stroke="#b58a52" strokeWidth="1.5" />
    <path d="M12 24 L12 48 L32 58 L32 34 Z" fill="#c79a64" stroke="#b58a52" strokeWidth="1.5" />
    <path d="M52 24 L52 48 L32 58 L32 34 Z" fill="#b58a52" stroke="#9a7340" strokeWidth="1.5" />
    <rect x="26" y="22" width="12" height="4" rx="1" fill="#f0e6c8" />
  </svg>
);

const ObjectThumb: React.FC<{ id: TargetObjectId }> = ({ id }) => {
  if (id === 'chip-laptop') return <ChipLaptopThumb />;
  if (id === 'chip-phone') return <ChipPhoneThumb />;
  if (id === 'chip-box') return <ChipBoxThumb />;

  if (id === 'chromebook') {
    return (
      <img
        src="/assets/thumb-chromebook.png"
        alt=""
        draggable={false}
        className={THUMB_CLASS}
      />
    );
  }

  if (id === 'pixel') {
    return (
      <img
        src="/assets/thumb-pixel.png"
        alt=""
        draggable={false}
        className={THUMB_CLASS}
      />
    );
  }

  return (
    <img
      src="/assets/thumb-mouthguard.png"
      alt=""
      draggable={false}
      className={THUMB_CLASS}
    />
  );
};

export const ObjectSelectorBar: React.FC<ObjectSelectorBarProps> = ({
  activeObjectId,
  onSelectObject,
  stickerCounts,
}) => {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center gap-2.5">
        {OBJECT_IDS.map((id) => {
          const spec = OBJECT_SPECS[id];
          const isActive = activeObjectId === id;
          const count = stickerCounts[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectObject(id)}
              aria-pressed={isActive}
              title={`${spec.label} (${spec.dimensionsLabel})`}
              className={`relative w-[56px] h-[56px] sm:w-[74px] sm:h-[74px] flex items-center justify-center transition-colors duration-150 cursor-pointer bg-[#f5f5f5] ${
                isActive
                  ? 'border-2 border-[#141414] bg-white'
                  : 'border border-[#444444] hover:border-[#141414] hover:bg-white'
              }`}
            >
              <ObjectThumb id={id} />
              {count > 0 && (
                <span className="absolute top-1 right-1.5 text-[10px] font-bold tabular-nums text-[#141414] bg-[#9CE023] px-1 leading-tight border border-[#141414]">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2 text-xs text-zinc-600 whitespace-nowrap">
        <span className="font-semibold text-[#141414]">
          {OBJECT_SPECS[activeObjectId].label}
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          {OBJECT_SPECS[activeObjectId].dimensionsLabel}
        </span>
      </div>
    </div>
  );
};
