'use client';

import React from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';

interface MobileProgressSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  defaultValue: number;
  formatValue?: (value: number) => string;
  onChange: (value: number) => void;
  onCommit?: () => void;
  onReset?: () => void;
  onCollapse?: () => void;
}

export function MobileProgressSlider({
  label,
  value,
  min,
  max,
  step = 1,
  defaultValue,
  formatValue,
  onChange,
  onCommit,
  onReset,
  onCollapse,
}: MobileProgressSliderProps) {
  const span = Math.max(0.0001, max - min);
  const currentPct = Math.max(0, Math.min(100, ((value - min) / span) * 100));
  const originValue = min < 0 && max > 0 ? 0 : defaultValue > min && defaultValue < max ? defaultValue : min;
  const originPct = Math.max(0, Math.min(100, ((originValue - min) / span) * 100));
  const fillLeftPct = Math.min(originPct, currentPct);
  const fillWidthPct = Math.abs(currentPct - originPct);
  const isModified = Math.abs(value - defaultValue) > 0.0001;

  const displayValue = formatValue
    ? formatValue(value)
    : step < 1
      ? value.toFixed(2)
      : `${value > 0 && min < 0 ? '+' : ''}${Math.round(value)}`;

  const tickCount = 21;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate text-xs font-semibold text-[#202124] dark:text-[#F1F3F4]">
            {label}
          </span>
          {isModified && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full bg-[#E8F0FE] px-2 py-0.5 text-[11px] font-medium text-[#1A73E8] hover:bg-[#D2E3FC] dark:bg-[#4285F4]/20 dark:text-[#8AB4F8]"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono-num min-w-[3ch] text-right text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8]">
            {displayValue}
          </span>
          {onCollapse && (
            <button
              type="button"
              onClick={onCollapse}
              aria-label={`Collapse ${label} slider`}
              className="flex h-6 w-6 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#E8EAED] dark:text-[#9AA0A6] dark:hover:bg-[#232B38]"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="relative flex h-7 w-full items-center touch-none select-none">
        {/* Background track */}
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#DADCE0] dark:bg-[#2D3542]">
          {/* Progress fill from origin */}
          <div
            style={{
              left: `${fillLeftPct}%`,
              width: `${fillWidthPct}%`,
            }}
            className="absolute inset-y-0 rounded-full bg-[#4285F4] dark:bg-[#8AB4F8]"
          />
        </div>

        {/* Ruler ticks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 flex items-center justify-between px-0.5"
        >
          {Array.from({ length: tickCount }).map((_, idx) => {
            const pct = (idx / (tickCount - 1)) * 100;
            const isOriginTick = Math.abs(pct - originPct) < 2.6;
            return (
              <span
                key={idx}
                className={`block w-px rounded-full ${
                  isOriginTick
                    ? 'h-3 bg-[#5F6368]/65 dark:bg-[#9AA0A6]/75'
                    : 'h-1.5 bg-[#5F6368]/25 dark:bg-[#9AA0A6]/25'
                }`}
              />
            );
          })}
        </div>

        {/* Visual thumb */}
        <div
          aria-hidden="true"
          style={{ left: `calc(${currentPct}% - 8px)` }}
          className="pointer-events-none absolute h-4 w-4 rounded-full border-2 border-white bg-[#4285F4] shadow-md transition-transform dark:border-[#171E29] dark:bg-[#8AB4F8]"
        />

        {/* Native accessible range input */}
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseUp={() => onCommit?.()}
          onTouchEnd={() => onCommit?.()}
          onKeyUp={() => onCommit?.()}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 touch-none"
        />
      </div>
    </div>
  );
}

interface MobileOptionButtonProps {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  modified?: boolean;
  onClick: () => void;
}

export function MobileOptionButton({
  label,
  icon,
  active = false,
  modified = false,
  onClick,
}: MobileOptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="flex min-w-[60px] shrink-0 flex-col items-center gap-1 py-0.5 text-center"
    >
      <span
        className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all ${
          active
            ? 'bg-[#4285F4] text-white shadow-sm ring-2 ring-[#4285F4]/25 dark:bg-[#8AB4F8] dark:text-[#0F141C] dark:ring-[#8AB4F8]/30'
            : modified
              ? 'border border-[#4285F4]/40 bg-[#E8F0FE] text-[#1A73E8] dark:border-[#8AB4F8]/40 dark:bg-[#4285F4]/20 dark:text-[#8AB4F8]'
              : 'bg-[#F1F3F4] text-[#5F6368] hover:bg-[#E8EAED] dark:bg-[#232B38] dark:text-[#9AA0A6] dark:hover:bg-[#2D3748]'
        }`}
      >
        {icon}
        {modified && !active && (
          <span
            aria-hidden="true"
            className="absolute top-0.5 right-0.5 h-2 w-2 rounded-full bg-[#4285F4] ring-2 ring-white dark:bg-[#8AB4F8] dark:ring-[#171E29]"
          />
        )}
      </span>
      <span
        className={`max-w-[66px] truncate text-[11px] leading-tight whitespace-nowrap ${
          active
            ? 'font-semibold text-[#1A73E8] dark:text-[#8AB4F8]'
            : modified
              ? 'font-medium text-[#202124] dark:text-[#F1F3F4]'
              : 'font-medium text-[#5F6368] dark:text-[#9AA0A6]'
        }`}
      >
        {label}
      </span>
    </button>
  );
}

interface MobileDockShellProps {
  tabs?: React.ReactNode;
  optionsStrip: React.ReactNode;
  activeControl?: React.ReactNode;
  footerLeft?: React.ReactNode;
  onDone: () => void;
  doneLabel?: string;
}

export function MobileDockShell({
  tabs,
  optionsStrip,
  activeControl,
  footerLeft,
  onDone,
  doneLabel = 'Done',
}: MobileDockShellProps) {
  return (
    <div className="flex flex-col bg-white dark:bg-[#171E29]">
      {tabs && (
        <div className="studio-scroll flex items-center gap-1 overflow-x-auto border-b border-[#DADCE0] px-2.5 py-1.5 dark:border-[#2B3340]">
          {tabs}
        </div>
      )}

      <div className="studio-scroll flex items-start gap-1.5 overflow-x-auto px-3 py-2">
        {optionsStrip}
      </div>

      {activeControl && (
        <div className="border-t border-[#DADCE0]/80 bg-[#F8FAFD] px-4 py-2.5 dark:border-[#2B3340] dark:bg-[#0F141C]/80">
          {activeControl}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 border-t border-[#DADCE0] px-3 py-1.5 dark:border-[#2B3340]">
        <div className="flex min-w-0 items-center gap-2">{footerLeft}</div>
        <button
          type="button"
          onClick={onDone}
          className="inline-flex h-7 items-center rounded-full px-3.5 text-xs font-semibold text-[#1A73E8] hover:bg-[#E8F0FE] dark:text-[#8AB4F8] dark:hover:bg-[#4285F4]/15"
        >
          {doneLabel}
        </button>
      </div>
    </div>
  );
}
