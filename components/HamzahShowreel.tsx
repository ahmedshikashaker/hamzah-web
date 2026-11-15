"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Player, type PlayerRef } from "@remotion/player";
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  HamzahShowreelComposition,
  SHOWREEL_DURATION_FRAMES,
  SHOWREEL_DURATION_SECONDS,
  SHOWREEL_FPS,
} from "@/remotion/HamzahShowreelComposition";
import { ShowreelAudioEngine } from "@/lib/procedural-audio";
import { productsSuite } from "@/lib/products-data";
import type { Locale } from "@/lib/i18n/config";

interface ChapterDef {
  id: string;
  index: string;
  frame: number;
  label: { en: string; ar: string };
}

const CHAPTERS: ChapterDef[] = [
  { id: "intro", index: "01", frame: 0, label: { en: "Overview", ar: "نظرة عامة" } },
  { id: "talent", index: "02", frame: 240, label: { en: "Talent Metrics", ar: "المؤشرات" } },
  { id: "services", index: "03", frame: 600, label: { en: "8 Services", ar: "8 خدمات" } },
  { id: "products", index: "04", frame: 1500, label: { en: "10 Platforms", ar: "10 منصات" } },
  { id: "launch", index: "05", frame: 4500, label: { en: "Engage", ar: "التواصل" } },
];

const TRANSITION_FRAMES = [0, 240, 600, 1500, 1800, 2100, 2400, 2700, 3000, 3300, 3600, 3900, 4200, 4500];

function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.min(SHOWREEL_DURATION_SECONDS, Math.floor(seconds)));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export interface HamzahShowreelProps {
  lang: Locale;
  variant?: "hero" | "products";
  className?: string;
}

/**
 * Institutional Executive Briefing Cinema Frame (1080p60 Remotion Player).
 * Strictly zero gradients, sharp 1px Swiss borders, solid monochrome controls.
 */
export function HamzahShowreel({
  lang,
  variant = "hero",
  className = "",
}: HamzahShowreelProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);
  const audioRef = useRef<ShowreelAudioEngine | null>(null);
  const lastBucketRef = useRef<number>(-1);

  const [langOverride, setLangOverride] = useState<{
    base: Locale;
    value: Locale;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [theatreOpen, setTheatreOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoLang: Locale =
    langOverride && langOverride.base === lang ? langOverride.value : lang;
  const isAr = videoLang === "ar";

  useEffect(() => {
    const handleOpenTheatre = () => {
      setTheatreOpen(true);
      if (!audioRef.current) {
        audioRef.current = new ShowreelAudioEngine();
      }
      const ok = audioRef.current.start();
      setSoundEnabled(ok);
      playerRef.current?.seekTo(0);
      playerRef.current?.play();
      setIsPlaying(true);
    };

    window.addEventListener("open-hamzah-showreel", handleOpenTheatre);
    return () => {
      window.removeEventListener("open-hamzah-showreel", handleOpenTheatre);
    };
  }, []);

  useEffect(() => {
    return () => {
      audioRef.current?.destroy();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!theatreOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTheatreOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [theatreOpen]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const f = e.detail.frame;
      setCurrentFrame(f);

      let bucket = 0;
      for (let i = 0; i < TRANSITION_FRAMES.length; i++) {
        if (f >= TRANSITION_FRAMES[i]) bucket = i;
      }
      if (bucket !== lastBucketRef.current) {
        lastBucketRef.current = bucket;
        audioRef.current?.triggerScenePulse(55 + (bucket % 4) * 8);
      }
    };

    const onPlay = () => {
      setIsPlaying(true);
      audioRef.current?.setPlaying(true);
    };

    const onPause = () => {
      setIsPlaying(false);
      audioRef.current?.setPlaying(false);
    };

    player.addEventListener("frameupdate", onFrameUpdate);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);

    return () => {
      player.removeEventListener("frameupdate", onFrameUpdate);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
    };
  }, [theatreOpen]);

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  }, [isPlaying]);

  const seekToFrame = useCallback((targetFrame: number) => {
    const clamped = Math.max(0, Math.min(SHOWREEL_DURATION_FRAMES - 1, Math.round(targetFrame)));
    playerRef.current?.seekTo(clamped);
    setCurrentFrame(clamped);
    audioRef.current?.playChime(587.33);
  }, []);

  const toggleSound = useCallback(() => {
    if (!soundEnabled) {
      if (!audioRef.current) {
        audioRef.current = new ShowreelAudioEngine();
      }
      const started = audioRef.current.start();
      setSoundEnabled(started);
      if (started && !isPlaying) {
        playerRef.current?.play();
      }
    } else {
      audioRef.current?.stop();
      setSoundEnabled(false);
    }
  }, [soundEnabled, isPlaying]);

  const launchFullShowreelWithSound = useCallback(() => {
    setTheatreOpen(true);
    if (!audioRef.current) {
      audioRef.current = new ShowreelAudioEngine();
    }
    const started = audioRef.current.start();
    setSoundEnabled(started);
    playerRef.current?.seekTo(0);
    playerRef.current?.play();
    setIsPlaying(true);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const node = containerRef.current;
    if (!node) return;
    try {
      if (!document.fullscreenElement) {
        await node.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setTheatreOpen((prev) => !prev);
    }
  }, []);

  const handleExploreProducts = useCallback(() => {
    setTheatreOpen(false);
    if (variant === "products") {
      const el = document.getElementById("loyalty-cards");
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${lang}/products`);
    }
  }, [lang, router, variant]);

  const handleHireTalent = useCallback(() => {
    setTheatreOpen(false);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${lang}#contact`);
    }
  }, [lang, router]);

  const handleReplay = useCallback(() => {
    seekToFrame(0);
    playerRef.current?.play();
  }, [seekToFrame]);

  const activeChapterId = useMemo(() => {
    let active = CHAPTERS[0].id;
    for (const ch of CHAPTERS) {
      if (currentFrame >= ch.frame) active = ch.id;
    }
    return active;
  }, [currentFrame]);

  const activeProductIndex = useMemo(() => {
    if (currentFrame < 1500 || currentFrame >= 4500) return -1;
    return Math.min(9, Math.floor((currentFrame - 1500) / 300));
  }, [currentFrame]);

  const inputProps = useMemo(
    () => ({
      lang: videoLang,
      showCaptions: true,
      onExploreProducts: handleExploreProducts,
      onHireTalent: handleHireTalent,
      onReplay: handleReplay,
    }),
    [videoLang, handleExploreProducts, handleHireTalent, handleReplay],
  );

  const progressPct = (currentFrame / SHOWREEL_DURATION_FRAMES) * 100;
  const elapsedSeconds = currentFrame / SHOWREEL_FPS;

  const renderPlayerShell = (inModal: boolean) => (
    <div
      ref={inModal ? undefined : containerRef}
      dir={isAr ? "rtl" : "ltr"}
      className={`border border-[#2f213f] bg-[#120c19] text-[#f6f1fb] ${
        inModal ? "mx-auto w-full max-w-6xl" : ""
      }`}
    >
      {/* Top Architectural Telemetry & Chapter Deck */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2f213f] bg-[#170f20] px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-[#ffb951]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f6f1fb]">
            {isAr ? "الإيجاز التنفيذي · 1080P60" : "EXECUTIVE BRIEFING · 1080P60"}
          </span>
        </div>

        {/* 5 Sharp Chapter Tabs */}
        <div
          role="tablist"
          aria-label={isAr ? "فصول الفيديو" : "Showreel Chapters"}
          className="flex flex-wrap items-center border border-[#2f213f] bg-[#120c19]"
        >
          {CHAPTERS.map((ch) => {
            const active = ch.id === activeChapterId;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => seekToFrame(ch.frame)}
                className={`inline-flex items-center gap-1.5 border-e border-[#2f213f] px-3 py-1.5 text-xs font-medium last:border-e-0 transition-colors ${
                  active
                    ? "bg-[#ffb951] font-semibold text-[#1e1425]"
                    : "text-[#9f8cb3] hover:bg-[#1d1427] hover:text-[#f6f1fb]"
                }`}
              >
                <span className="font-mono text-[10px]">{ch.index}</span>
                <span>{ch.label[videoLang]}</span>
              </button>
            );
          })}
        </div>

        {/* Bilingual Video Switch (EN / عربي) + Close Modal */}
        <div className="flex items-center gap-2">
          <div className="inline-flex border border-[#2f213f] bg-[#120c19] p-0.5" dir="ltr">
            {(["en", "ar"] as const).map((code) => {
              const selected = videoLang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLangOverride({ base: lang, value: code });
                    audioRef.current?.playChime(659.25);
                  }}
                  className={`px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                    selected ? "bg-[#ffb951] text-[#1e1425]" : "text-[#9f8cb3] hover:text-[#f6f1fb]"
                  }`}
                >
                  {code === "en" ? "EN" : "AR"}
                </button>
              );
            })}
          </div>

          {inModal ? (
            <button
              type="button"
              onClick={() => setTheatreOpen(false)}
              aria-label={isAr ? "إغلاق وضع المسرح" : "Close theatre mode"}
              className="inline-flex h-7 w-7 items-center justify-center border border-[#2f213f] bg-[#1d1427] text-[#f6f1fb] hover:bg-[#ffb951] hover:text-[#1e1425]"
            >
              <X size={14} />
            </button>
          ) : null}
        </div>
      </div>

      {/* 16:9 Remotion 60 FPS Video Stage */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#120c19]">
        <Player
          ref={playerRef}
          component={HamzahShowreelComposition}
          inputProps={inputProps}
          durationInFrames={SHOWREEL_DURATION_FRAMES}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={SHOWREEL_FPS}
          autoPlay
          loop
          controls={false}
          clickToPlay={false}
          acknowledgeRemotionLicense
          style={{
            width: "100%",
            height: "100%",
          }}
        />

        {/* Crisp Corner Theatre + Sound Prompt when Muted & Inline */}
        {!inModal && !soundEnabled ? (
          <div className="pointer-events-none absolute end-4 top-4 z-10">
            <button
              type="button"
              onClick={launchFullShowreelWithSound}
              className="pointer-events-auto inline-flex items-center gap-2 border border-[#493460] bg-[#120c19]/95 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f6f1fb] transition-colors hover:border-[#ffb951] hover:bg-[#ffb951] hover:text-[#1e1425]"
            >
              <Volume2 size={13} className="shrink-0" />
              <span>
                {isAr ? "وضع المسرح مع الصوت · 01:25" : "LAUNCH WITH AUDIO · 01:25"}
              </span>
            </button>
          </div>
        ) : null}
      </div>

      {/* 10-Platform Direct Frame Jump Strip */}
      <div
        className="flex items-center overflow-x-auto border-t border-[#2f213f] bg-[#170f20]"
        dir="ltr"
      >
        <span className="shrink-0 border-r border-[#2f213f] px-3.5 py-2 font-mono text-[10px] font-semibold tracking-wider text-[#c9a6ea] uppercase">
          INDEX 01—10
        </span>
        {productsSuite.map((prod, idx) => {
          const isCurr = idx === activeProductIndex;
          return (
            <button
              key={prod.id}
              type="button"
              onClick={() => seekToFrame(1500 + idx * 300)}
              className={`shrink-0 border-r border-[#2f213f] px-3 py-2 font-mono text-[11px] transition-colors ${
                isCurr
                  ? "bg-[#ffb951] font-bold text-[#1e1425]"
                  : "text-[#9f8cb3] hover:bg-[#1d1427] hover:text-[#f6f1fb]"
              }`}
            >
              {prod.index} {prod.title.en.split(" ")[0]}
            </button>
          );
        })}
      </div>

      {/* Bottom Control Deck: Solid Scrubber, Play/Pause, Timecode, Sound, Fullscreen */}
      <div className="border-t border-[#2f213f] bg-[#120c19] px-4 py-3 sm:px-5">
        {/* Solid Brand Gold Scrubber Timeline (Zero Gradient) */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={isAr ? "شريط زمن الفيديو" : "Video timeline scrubber"}
          aria-valuemin={0}
          aria-valuemax={SHOWREEL_DURATION_SECONDS}
          aria-valuenow={Math.round(elapsedSeconds)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") seekToFrame(currentFrame + 180);
            if (e.key === "ArrowLeft") seekToFrame(currentFrame - 180);
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = isAr
              ? (rect.right - e.clientX) / rect.width
              : (e.clientX - rect.left) / rect.width;
            seekToFrame(ratio * SHOWREEL_DURATION_FRAMES);
          }}
          className="group/scrub relative mb-3 flex h-4 cursor-pointer items-center"
        >
          <div className="relative h-1 w-full bg-[#2f213f] transition-all group-hover/scrub:h-1.5">
            <div
              className="h-full bg-[#ffb951]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {CHAPTERS.slice(1).map((ch) => {
            const pos = (ch.frame / SHOWREEL_DURATION_FRAMES) * 100;
            return (
              <span
                key={ch.id}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 h-2.5 w-px -translate-y-1/2 bg-[#755a8f]"
                style={isAr ? { right: `${pos}%` } : { left: `${pos}%` }}
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? (isAr ? "إيقاف مؤقت" : "Pause") : isAr ? "تشغيل" : "Play"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#ffb951] text-[#1e1425] transition-colors hover:bg-[#ffcd80]"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} className="translate-x-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleReplay}
              aria-label={isAr ? "إعادة التشغيل" : "Replay"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#2f213f] bg-[#1d1427] text-[#c8b8da] transition-colors hover:border-[#ffb951] hover:text-[#ffb951]"
            >
              <RotateCcw size={13} />
            </button>

            <span className="ms-1 font-mono text-xs font-medium text-[#c8b8da] tabular" dir="ltr">
              {formatTime(elapsedSeconds)} / {formatTime(SHOWREEL_DURATION_SECONDS)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex h-8 items-center gap-2 rounded-[2px] border px-3 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                soundEnabled
                  ? "border-[#ffb951] bg-[#ffb951] text-[#1e1425]"
                  : "border-[#2f213f] bg-[#1d1427] text-[#c8b8da] hover:border-[#ffb951] hover:text-[#ffb951]"
              }`}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span>
                {soundEnabled
                  ? isAr
                    ? "الصوت مفعّل"
                    : "AUDIO ON"
                  : isAr
                    ? "تفعيل الصوت"
                    : "UNMUTE"}
              </span>
            </button>

            {!inModal ? (
              <button
                type="button"
                onClick={launchFullShowreelWithSound}
                className="hidden h-8 items-center gap-1.5 rounded-[2px] border border-[#2f213f] bg-[#1d1427] px-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f6f1fb] transition-colors hover:border-[#ffb951] hover:bg-[#ffb951] hover:text-[#1e1425] sm:inline-flex"
              >
                <Maximize2 size={12} />
                <span>{isAr ? "وضع المسرح" : "THEATRE"}</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#2f213f] bg-[#1d1427] text-[#c8b8da] transition-colors hover:border-[#ffb951] hover:text-[#ffb951]"
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className={className}>{renderPlayerShell(false)}</div>

      {theatreOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "الإيجاز التنفيذي لشركة حمزة" : "Hamzah LLC Executive Briefing"}
          data-lenis-prevent
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTheatreOpen(false);
          }}
        >
          {renderPlayerShell(true)}
        </div>
      ) : null}
    </>
  );
}
