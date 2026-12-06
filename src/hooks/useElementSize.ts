'use client';

import { useEffect, useRef, useState } from 'react';

export function useElementSize<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize((prev) =>
        Math.abs(prev.width - rect.width) < 1 && Math.abs(prev.height - rect.height) < 1
          ? prev
          : { width: rect.width, height: rect.height }
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, width: size.width, height: size.height };
}

export function fitAspectSize(
  availWidth: number,
  availHeight: number,
  contentWidth: number,
  contentHeight: number,
  padding = 0
): { width: number; height: number } | null {
  const maxW = Math.max(0, availWidth - padding * 2);
  const maxH = Math.max(0, availHeight - padding * 2);
  if (maxW <= 0 || maxH <= 0 || contentWidth <= 0 || contentHeight <= 0) {
    return null;
  }
  const scale = Math.min(maxW / contentWidth, maxH / contentHeight);
  return {
    width: Math.max(1, Math.floor(contentWidth * scale)),
    height: Math.max(1, Math.floor(contentHeight * scale)),
  };
}
