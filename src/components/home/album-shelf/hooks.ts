"use client";

import { useEffect, type RefObject } from "react";

/**
 * Click-outside / Escape dismissal for the shelf. Pressing header controls
 * never closes the open record (the header floats over the page).
 */
export function useShelfDismiss(
  rootRef: RefObject<HTMLDivElement | null>,
  recordSelector: string,
  onDismiss: () => void,
  onEscape: () => void,
) {
  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Element &&
        rootRef.current?.contains(target) &&
        target.closest(recordSelector)
      ) {
        return;
      }
      if (target instanceof Element && target.closest("header")) {
        return;
      }
      onDismiss();
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      onEscape();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [rootRef, recordSelector, onDismiss, onEscape]);
}

/** Scrolls the rail so the active record is centred. */
export function useCenterActiveRecord(
  activeId: string | null,
  rootRef: RefObject<HTMLDivElement | null>,
  railRef: RefObject<HTMLDivElement | null>,
  recordSelector: (id: string) => string,
) {
  useEffect(() => {
    if (!activeId) return;
    const record = rootRef.current?.querySelector<HTMLElement>(
      recordSelector(activeId),
    );
    const position = record?.parentElement;
    const railElement = railRef.current;
    if (!position || !railElement) return;
    const max = railElement.scrollWidth - railElement.clientWidth;
    const centered =
      position.offsetLeft - (railElement.clientWidth - position.offsetWidth) / 2;
    const next = Math.max(0, Math.min(max, centered));
    if (Math.abs(next - railElement.scrollLeft) > 1) {
      railElement.scrollLeft = next;
    }
  }, [activeId, rootRef, railRef, recordSelector]);
}
