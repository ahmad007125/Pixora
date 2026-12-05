'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { ReactNode } from 'react';

/** Handle height. The closed drawer peeks by exactly this amount. */
const HANDLE = '2.75rem';
/** Panel height. Kept short so the photo and the rest of the page stay on screen. */
const PANEL = 'min(38vh, 20rem)';

export function studioDrawerPaddingClass(open: boolean) {
  return open ? 'pb-[calc(2.75rem+min(38vh,20rem))]' : 'pb-11';
}

export function StudioBottomDrawer({
  open,
  onToggle,
  label = 'Editor',
  panelId,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  label?: string;
  panelId: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{ transform: open ? 'translateY(0)' : `translateY(calc(100% - ${HANDLE}))` }}
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-40 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${ open ? 'drawer-open' : 'drawer-closed'}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="pointer-events-auto flex h-11 w-full items-center justify-center gap-2 rounded-t-2xl border border-b-0 border-[#DADCE0] bg-white text-[#1A73E8] shadow-[0_-10px_28px_rgba(15,20,28,0.1)] hover:bg-[#F8FAFD] dark:border-[#2B3340] dark:bg-[#171E29] dark:text-[#8AB4F8] dark:hover:bg-[#1F2735]"
      >
        <span className="h-1 w-10 rounded-full bg-[#DADCE0] dark:bg-[#3C4656]" aria-hidden />
        {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        <span className="text-xs font-semibold">{open ? 'Hide' : label}</span>
      </button>
      <aside
        id={panelId}
        aria-hidden={!open}
        inert={!open}
        style={{ height: PANEL }}
        className={`studio-scroll flex w-full flex-col overflow-y-auto border-t border-[#DADCE0] bg-white shadow-[0_-18px_40px_rgba(15,20,28,0.14)] dark:border-[#2B3340] dark:bg-[#171E29] ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {children}
      </aside>
    </div>
  );
}
