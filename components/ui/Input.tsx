"use client";

import { ComponentProps } from "react";
import { FieldShell, controlClasses, useFieldId } from "./Field";

interface InputProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", id, ...props }: InputProps) {
  const inputId = useFieldId(id);

  return (
    <FieldShell id={inputId} label={label} error={error}>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`${controlClasses} h-12 ${className}`}
        {...props}
      />
    </FieldShell>
  );
}
