"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Messages } from "@/lib/i18n/messages";

interface FormData {
  fullName: string;
  email: string;
  company: string;
  serviceType: string;
  message: string;
}

type FieldName = keyof FormData;

const FIELD_ORDER: FieldName[] = ["fullName", "email", "company", "serviceType", "message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactFormProps {
  lang: string;
  copy: Messages["contact"];
  defaultServiceType?: string;
  defaultMessage?: string;
  productName?: string;
}

/** Lead form → POST /api/contact (SMTP). Validation and payload match the API contract. */
export function ContactForm({ lang, copy, defaultServiceType = "", defaultMessage = "", productName }: ContactFormProps) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  const initialData = useMemo<FormData>(
    () => ({ fullName: "", email: "", company: "", serviceType: defaultServiceType, message: defaultMessage }),
    [defaultServiceType, defaultMessage],
  );
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const pending = resetTimer;
    return () => window.clearTimeout(pending.current);
  }, []);

  const validate = () => {
    const next: Partial<FormData> = {};
    if (!data.fullName.trim()) next.fullName = copy.required;
    if (!data.email.trim()) next.email = copy.required;
    else if (!EMAIL_PATTERN.test(data.email)) next.email = copy.invalidEmail;
    if (!data.company.trim()) next.company = copy.required;
    if (!data.serviceType) next.serviceType = copy.required;
    if (!data.message.trim()) next.message = copy.required;
    setErrors(next);

    const firstInvalid = FIELD_ORDER.find((name) => next[name]);
    if (firstInvalid) {
      const field = formRef.current?.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
    }
    return !firstInvalid;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting || !validate()) return;
    setSubmitError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang, productName: productName ?? null }),
      });
      if (!response.ok) throw new Error("Contact request failed");
      setSent(true);
      setData(initialData);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setSent(false), 8000);
    } catch {
      setSubmitError(copy.sendError);
    } finally {
      setSubmitting(false);
    }
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = event.target.name as FieldName;
    const value = event.target.value;
    setData((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
    if (submitError) setSubmitError("");
  };

  const options = useMemo(() => {
    const values = [...copy.serviceOptions];
    if (defaultServiceType && !values.some((item) => item.value === defaultServiceType)) {
      values.unshift({ value: defaultServiceType, label: defaultServiceType });
    }
    return values;
  }, [defaultServiceType, copy.serviceOptions]);

  const field = (name: FieldName) => ({
    id: `${uid}-${name}`,
    name,
    value: data[name],
    onChange,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
    className: "field-input",
  });
  const error = (name: FieldName) =>
    errors[name] ? (
      <p id={`${uid}-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  if (sent) {
    return (
      <div role="status" className="fade-up flex min-h-[24rem] flex-col justify-center border-y border-line py-12">
        <span className="sun text-[3.5rem]" aria-hidden="true" />
        <p className="display-l mt-8">{copy.sentTitle}</p>
        <p className="body-l mt-4 text-soft">{productName ? copy.sentBodyProduct : copy.sentBody}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-7">
      {productName ? (
        <p className="flex items-center gap-3 border-y border-line py-3 text-[0.95rem]">
          <span className="sun" aria-hidden="true" />
          <span className="text-soft">{copy.bookingFor}</span>
          <span className="font-semibold">{productName}</span>
        </p>
      ) : null}

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={`${uid}-fullName`} className="field-label">
            {copy.fullName}
          </label>
          <input {...field("fullName")} autoComplete="name" placeholder={copy.namePlaceholder} />
          {error("fullName")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-email`} className="field-label">
            {copy.emailLabel}
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" dir="ltr" placeholder={copy.emailPlaceholder} />
          {error("email")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-company`} className="field-label">
            {copy.company}
          </label>
          <input {...field("company")} autoComplete="organization" placeholder={copy.companyPlaceholder} />
          {error("company")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-serviceType`} className="field-label">
            {copy.serviceType}
          </label>
          <select {...field("serviceType")}>
            <option value="">{copy.select}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {error("serviceType")}
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${uid}-message`} className="field-label">
          {copy.message}
        </label>
        <textarea {...field("message")} rows={4} placeholder={copy.messagePlaceholder} />
        {error("message")}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <button type="submit" className="btn" disabled={submitting} aria-busy={submitting}>
          {submitting ? (
            <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-current border-t-transparent [animation:spin_0.8s_linear_infinite]" />
          ) : (
            <span className="sun" aria-hidden="true" />
          )}
          {submitting ? copy.sendingMessage : productName ? copy.requestProductDemo : copy.sendMessage}
        </button>
        {submitError ? (
          <p role="alert" className="field-error !mt-0 max-w-[26rem]">
            {submitError}
          </p>
        ) : null}
      </div>
    </form>
  );
}
