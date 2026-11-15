"use client";

import { createContext, useCallback, useContext, useState } from "react";
import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

const FilmTheater = dynamic(() => import("./FilmTheater").then((mod) => mod.FilmTheater), { ssr: false });

interface Origin {
  x: number;
  y: number;
}

interface FilmApi {
  /** Open the theatre. Pass the pointer position so the screen opens from it. */
  open: (origin?: Origin, startAt?: number) => void;
}

const FilmContext = createContext<FilmApi>({ open: () => {} });

export const useFilm = () => useContext(FilmContext);

interface FilmProviderProps {
  lang: Locale;
  copy: Messages["film"];
  /** Chapter names keyed by chapter id (product names). */
  chapterNames: Record<string, string>;
  children: React.ReactNode;
}

export function FilmProvider({ lang, copy, chapterNames, children }: FilmProviderProps) {
  const [session, setSession] = useState<{ origin: Origin; startAt: number } | null>(null);

  const open = useCallback((origin?: Origin, startAt = 0) => {
    setSession({
      origin: origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      startAt,
    });
  }, []);

  const [api] = useState<FilmApi>(() => ({ open: (origin, startAt) => open(origin, startAt) }));

  return (
    <FilmContext.Provider value={api}>
      {children}
      {session ? (
        <FilmTheater
          lang={lang}
          copy={copy}
          chapterNames={chapterNames}
          origin={session.origin}
          startAt={session.startAt}
          onClose={() => setSession(null)}
        />
      ) : null}
    </FilmContext.Provider>
  );
}
