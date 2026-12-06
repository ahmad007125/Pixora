'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { PanelRightClose, X } from 'lucide-react';

export function useEditorDrawerState() {
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isOpen = isDesktop ? desktopOpen : mobileOpen;

  const toggle = useCallback(() => {
    if (window.innerWidth >= 1280) {
      setDesktopOpen((v) => !v);
    } else {
      setMobileOpen((v) => !v);
    }
  }, []);

  const openForCurrentViewport = useCallback(() => {
    if (window.innerWidth >= 1280) {
      setDesktopOpen(true);
    } else {
      setMobileOpen(true);
    }
  }, []);

  const closeDesktop = useCallback(() => setDesktopOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return {
    desktopOpen,
    mobileOpen,
    isOpen,
    isDesktop,
    toggle,
    openForCurrentViewport,
    closeDesktop,
    closeMobile,
  };
}

interface EditorWorkspaceShellProps {
  toolbar: React.ReactNode;
  banner?: React.ReactNode;
  inspector: React.ReactNode;
  inspectorTitle: string;
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseDesktop: () => void;
  onCloseMobile: () => void;
  isFullscreen?: boolean;
  children: React.ReactNode;
}

export function EditorWorkspaceShell({
  toolbar,
  banner,
  inspector,
  inspectorTitle,
  desktopOpen,
  mobileOpen,
  onCloseDesktop,
  onCloseMobile,
  isFullscreen = false,
  children,
}: EditorWorkspaceShellProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen, onCloseMobile]);

  return (
    // <div className="flex min-h-0 w-full max-w-[1600px] flex-1 flex-col overflow-hidden bg-[#F8FAFD] dark:bg-[#0F141C] lg:rounded-4xl xl:p-8 lg:p-6 md:p-4">
    <div className="flex min-h-0 w-full max-w-[1600px] flex-1 flex-col overflow-hidden">
      <div
        className={
          isFullscreen
            ? 'fixed inset-0 z-50 flex min-h-0 flex-1 bg-white dark:bg-[#171E29]'
            : 'flex min-h-0 w-full flex-1 items-stretch overflow-hidden'
        }
      >
        {/* Main Body Content — pushed to the left on desktop when right sidebar opens */}
        <div
          className={`flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#F8FAFD] dark:bg-[#0F141C] bg-[#F8FAFD] dark:bg-[#0F141C] lg:rounded-4xl xl:p-8 lg:p-6 md:p-4 ${
            isFullscreen ? '' : 'lg:rounded-4xl'
          }`}
        >
          <div className="shrink-0 border-b border-[#DADCE0] bg-white px-3 py-2 sm:px-4 sm:py-2.5 dark:border-[#2B3340] dark:bg-[#171E29]">
            {toolbar}
          </div>

          {banner}

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
        </div>

        {/* Desktop (>= 1280px): Right Sidebar matching Left Sidebar styling, pushing body content left */}
        <aside
          aria-hidden={!desktopOpen}
          inert={!desktopOpen}
          className={`hidden xl:flex shrink-0 flex-col overflow-hidden bg-white transition-[width,margin,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#171E29] ${
            desktopOpen
              ? isFullscreen
                ? 'w-84 border-l border-[#DADCE0] opacity-100 dark:border-[#2B3340]'
                : 'ml-6 w-80 2xl:w-84 opacity-100'
              : 'pointer-events-none ml-0 w-0 opacity-0'
          }`}
        >
          <div
            className={`flex h-full min-h-0 flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isFullscreen ? 'w-84' : 'w-80 2xl:w-84'
            } ${desktopOpen ? 'translate-x-0' : 'translate-x-6'}`}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#DADCE0] px-4 dark:border-[#2B3340]">
              <span className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F3F4]">
                {inspectorTitle}
              </span>
              <button
                type="button"
                onClick={onCloseDesktop}
                title="Hide editor sidebar"
                aria-label="Hide editor sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#5F6368] transition-colors hover:bg-[#F1F3F4] hover:text-[#202124] dark:text-[#9AA0A6] dark:hover:bg-[#1F2735] dark:hover:text-[#F1F3F4]"
              >
                <PanelRightClose className="h-4 w-4" />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{inspector}</div>
          </div>
        </aside>

        {/* Mobile & iPad (< 1280px): Position Fixed Bottom Drawer without disturbing body content */}
        <div
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
          className={`fixed inset-0 z-50 flex flex-col justify-end xl:hidden ${
            mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div
            className={`fixed inset-0 bg-black/35 backdrop-blur-[1px] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              mobileOpen ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal={mobileOpen}
            aria-label={inspectorTitle}
            className={`relative z-10 flex max-h-[72dvh] w-full flex-col rounded-t-3xl border-t border-[#DADCE0] bg-white shadow-[0_-16px_40px_rgba(15,20,28,0.22)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:border-[#2B3340] dark:bg-[#171E29] ${
              mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            <div className="flex shrink-0 flex-col border-b border-[#DADCE0] px-4 pt-2.5 pb-2.5 dark:border-[#2B3340]">
              <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#DADCE0] dark:bg-[#3A4352]" />
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F3F4]">
                  {inspectorTitle}
                </span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close editor drawer"
                  className="inline-flex h-9 items-center gap-1 rounded-xl px-2.5 text-xs font-medium text-[#1A73E8] hover:bg-[#E8F0FE] dark:text-[#8AB4F8] dark:hover:bg-[#4285F4]/15"
                >
                  <span>Done</span>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{inspector}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
