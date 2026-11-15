"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { EASE_OUT_EXPO } from "@/lib/motion";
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

const createInitialData = (defaultServiceType = "", defaultMessage = ""): FormData => ({
  fullName: "",
  email: "",
  company: "",
  serviceType: defaultServiceType,
  message: defaultMessage,
});

interface ContactFormProps {
  lang: string;
  copy: Messages["contact"];
  defaultServiceType?: string;
  defaultMessage?: string;
  productName?: string;
}

/** Lead form → POST /api/contact (SMTP). Validation and payload match the API contract. */
export function ContactForm({
  lang,
  copy,
  defaultServiceType = "",
  defaultMessage = "",
  productName,
}: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  const initialData = useMemo(
    () => createInitialData(defaultServiceType, defaultMessage),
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
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          company: data.company,
          serviceType: data.serviceType,
          message: data.message,
          lang,
          productName: productName ?? null,
        }),
      });

      if (!response.ok) throw new Error("Contact request failed");

      setSent(true);
      setData(initialData);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setSent(false), 5000);
    } catch {
      setSubmitError(copy.sendError);
    } finally {
      setSubmitting(false);
    }
  };

  const onChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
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
    return [{ value: "", label: copy.select }, ...values];
  }, [defaultServiceType, copy.select, copy.serviceOptions]);

  return (
    <div className="relative">
      <div className="mb-6 flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] uppercase tracking-wider text-muted">
        <span>ENGAGEMENT INTAKE // SLA &lt; 24H</span>
        <span>WYOMING · GCC</span>
      </div>

      {productName ? (
        <div className="mb-6 flex items-center gap-3 rounded-[2px] border border-primary bg-accent-soft px-4 py-3">
          <span className="h-2 w-2 shrink-0 bg-emerald-500" />
          <p className="text-sm text-ink">
            {copy.bookingFor} <span className="font-bold">{productName}</span>
          </p>
        </div>
      ) : null}

      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <m.div
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="flex min-h-[420px] flex-col items-center justify-center border border-line bg-canvas p-8 text-center"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-[2px] border border-primary bg-primary text-on-primary">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <m.path
                  d="M5 12.5l4.2 4.2L19 7"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="square"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT_EXPO }}
                />
              </svg>
            </span>
            <h3 className="mt-6 text-2xl font-bold tracking-[-0.02em] text-ink">{copy.sentTitle}</h3>
            <p className="mt-2.5 max-w-sm text-sm text-muted">
              {productName ? copy.sentBodyProduct : copy.sentBody}
            </p>
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={formRef}
            onSubmit={submit}
            noValidate
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label={copy.fullName}
                name="fullName"
                autoComplete="name"
                value={data.fullName}
                onChange={onChange}
                placeholder={copy.namePlaceholder}
                error={errors.fullName}
              />
              <Input
                label={copy.emailLabel}
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                dir="ltr"
                value={data.email}
                onChange={onChange}
                placeholder={copy.emailPlaceholder}
                error={errors.email}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label={copy.company}
                name="company"
                autoComplete="organization"
                value={data.company}
                onChange={onChange}
                placeholder={copy.companyPlaceholder}
                error={errors.company}
              />
              <Select
                label={copy.serviceType}
                name="serviceType"
                value={data.serviceType}
                onChange={onChange}
                options={options}
                error={errors.serviceType}
              />
            </div>
            <Textarea
              label={copy.message}
              name="message"
              value={data.message}
              onChange={onChange}
              placeholder={copy.messagePlaceholder}
              error={errors.message}
            />

            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={submitting}
                arrow={!submitting}
                aria-busy={submitting}
              >
                {submitting ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border-2 border-current border-t-transparent [animation:spin_0.8s_linear_infinite]"
                    />
                    {copy.sendingMessage}
                  </>
                ) : productName ? (
                  copy.requestProductDemo
                ) : (
                  copy.sendMessage
                )}
              </Button>
            </div>

            <AnimatePresence>
              {submitError ? (
                <m.p
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden rounded-[2px] border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
                >
                  {submitError}
                </m.p>
              ) : null}
            </AnimatePresence>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
