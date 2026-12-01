'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

type Option = { id: string; label: string; count: number };

type Props = {
  label: string;
  allLabel: string;
  options: Option[];
  value: string | null;
  onChange: (value: string | null) => void;
};

/**
 * One single-select filter on /resources/insights: a pill that opens a list.
 * An option with no results under the other filters is shown, disabled.
 *
 * Keyboard: Tab reaches the pill, Enter or Space opens it and focuses the
 * current choice, Tab and the arrow keys move through the enabled options,
 * Enter picks one, Escape closes and hands focus back to the pill.
 */
export function InsightFilter({ label, allLabel, options, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);
  const panelId = useId();

  const current = options.find(o => o.id === value);

  const enabledButtons = () =>
    Array.from(panelRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])') ?? []);

  useEffect(() => {
    if (!open) return;
    const buttons = enabledButtons();
    (buttons.find(b => b.getAttribute('aria-pressed') === 'true') ?? buttons[0])?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  const pick = (id: string | null) => {
    onChange(id);
    close(true);
  };

  const onPanelKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const buttons = enabledButtons();
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next = e.key === 'ArrowDown' ? (i + 1) % buttons.length : (i - 1 + buttons.length) % buttons.length;
    buttons[next]?.focus();
  };

  const optionClass = (selected: boolean) =>
    `type-body-sm flex w-full items-center justify-between gap-4 rounded-xl px-4 py-2.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4DF7] disabled:cursor-not-allowed disabled:text-[#121212]/30 ${
      selected ? 'bg-[#f7f7f7] text-[#121212]' : 'text-[#4B4B4B] enabled:hover:bg-[#f7f7f7] enabled:hover:text-[#121212] enabled:focus-visible:bg-[#f7f7f7] enabled:focus-visible:text-[#121212]'
    }`;

  return (
    <div
      ref={rootRef}
      className="relative w-full sm:w-auto"
      onBlur={(e) => { if (open && !rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(o => !o)}
        onKeyDown={(e) => { if (e.key === 'Escape' && open) { e.preventDefault(); close(true); } }}
        className={`type-body-sm flex w-full items-center gap-2.5 rounded-full border bg-white py-2.5 pl-4 pr-3 font-semibold text-[#121212] transition-colors duration-300 hover:border-[#121212]/20 focus-visible:border-[#121212]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4DF7] sm:w-auto ${value ? 'border-[#4B4DF7]' : 'border-[#e5e7eb]'}`}
      >
        <span className="type-eyebrow font-medium text-[#4B4B4B]">{label}</span>
        <span className="min-w-0 truncate">{current ? current.label : allLabel}</span>
        <ChevronDown aria-hidden="true" className={`ml-auto h-4 w-4 shrink-0 text-[#4B4B4B] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul
          ref={panelRef}
          id={panelId}
          onKeyDown={onPanelKey}
          className="absolute left-0 right-0 z-20 mt-2 rounded-2xl border border-[#e5e7eb] bg-white p-2 shadow-xl sm:right-auto sm:min-w-[260px]"
        >
          <li>
            <button type="button" aria-pressed={value === null} onClick={() => pick(null)} className={optionClass(value === null)}>
              <span>{allLabel}</span>
              {value === null && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4B4DF7]" />}
            </button>
          </li>
          {options.map(o => (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={value === o.id}
                disabled={o.count === 0 && value !== o.id}
                onClick={() => pick(o.id)}
                className={optionClass(value === o.id)}
              >
                <span>{o.label}</span>
                <span className="flex shrink-0 items-center gap-2">
                  {value === o.id && <Check aria-hidden="true" className="h-4 w-4 text-[#4B4DF7]" />}
                  <span className={`tabular-nums ${o.count > 0 ? 'text-[#707070]' : ''}`}>{o.count}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
