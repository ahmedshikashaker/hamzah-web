"use client";

import { ComponentProps } from "react";
import { FieldShell, controlClasses, useFieldId } from "./Field";

interface TextareaProps extends ComponentProps<"textarea"> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = "", id, ...props }: TextareaProps) {
  const textareaId = useFieldId(id);

  return (
    <FieldShell id={textareaId} label={label} error={error}>
      <textarea
        id={textareaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        className={`${controlClasses} min-h-[148px] resize-y py-3.5 leading-relaxed ${className}`}
        {...props}
      />
    </FieldShell>
  );
}
