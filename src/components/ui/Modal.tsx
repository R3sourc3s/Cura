"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type ModalProps = HTMLAttributes<HTMLDivElement> & {
  /** Called on Escape. Use the same handler as the dialog's close button. */
  onClose: () => void;
  /** Accessible name, if the dialog has no h1–h3 heading to take it from. */
  label?: string;
};

let titleSeq = 0;

/**
 * The full-screen overlay for a dashboard pop-up, made into an accessible modal dialog:
 * announced as a dialog and named after its heading, focus moves in on open, Tab stays
 * inside, Escape closes, and focus goes back to whatever opened it.
 * Renders the overlay element itself, so pass the overlay's className and style.
 */
export default function Modal({ onClose, label, children, ...rest }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (!label) {
      const heading = el.querySelector<HTMLElement>("h1, h2, h3");
      if (heading) {
        if (!heading.id) heading.id = `modal-title-${++titleSeq}`;
        el.setAttribute("aria-labelledby", heading.id);
      }
    }

    // Skip controls that aren't rendered (display: none). Without layout (tests), keep them all.
    const focusables = () => {
      const all = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
      return el.getClientRects().length > 0 ? all.filter((n) => n.getClientRects().length > 0) : all;
    };
    const items = focusables();
    const firstField = items.find((n) => n.matches("input, select, textarea"));
    (firstField ?? items[0] ?? el).focus();

    function onKeyDown(e: KeyboardEvent) {
      // Leave keys pressed inside a dialog stacked on top of this one to that dialog.
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target && target !== el && target.closest('[aria-modal="true"]') !== el) return;

      if (e.key === "Escape") {
        e.stopPropagation();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) {
        e.preventDefault();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    el.addEventListener("keydown", onKeyDown);
    return () => {
      el.removeEventListener("keydown", onKeyDown);
      if (opener?.isConnected) opener.focus();
    };
  }, [label]);

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} {...rest}>
      {children}
    </div>
  );
}
