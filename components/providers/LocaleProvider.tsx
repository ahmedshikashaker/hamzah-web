"use client";

import { createContext, useContext } from "react";
import type { Direction, Locale } from "@/lib/i18n/config";

interface LocaleContextValue {
  locale: Locale;
  dir: Direction;
}

const LocaleContext = createContext<LocaleContextValue>({ locale: "en", dir: "ltr" });

export function LocaleProvider({
  locale,
  dir,
  children,
}: LocaleContextValue & { children: React.ReactNode }) {
  return <LocaleContext.Provider value={{ locale, dir }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/** 1 for LTR, -1 for RTL — multiply horizontal offsets by this. */
export function useDirectionSign() {
  return useContext(LocaleContext).dir === "rtl" ? -1 : 1;
}
