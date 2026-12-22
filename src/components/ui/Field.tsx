"use client";

import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";

const CONTROLS = new Set(["input", "select", "textarea"]);

/**
 * A form label above its control. When the child is a single input, select or textarea,
 * the label is linked to it (htmlFor/id), so screen readers announce the field by name and
 * clicking the label focuses the field.
 */
export default function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  const autoId = useId();
  const control =
    isValidElement(children) && typeof children.type === "string" && CONTROLS.has(children.type)
      ? (children as ReactElement<{ id?: string; required?: boolean; "aria-required"?: boolean }>)
      : null;
  const id = control ? control.props.id ?? autoId : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
        {label}
        {required && <span className="text-[var(--c-red)] ml-0.5" aria-hidden="true">*</span>}
      </label>
      {control
        ? cloneElement(control, { id, "aria-required": required || control.props.required || undefined })
        : children}
    </div>
  );
}
