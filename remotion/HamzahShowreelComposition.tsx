import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BACK_LEAF, FRONT_LEAF, MARK_VIEWBOX } from "../components/brand/mark";
import { coreServicesSuite, productsSuite, type ProductRecord } from "../lib/products-data";
import {
  WORLD_COASTLINE_RINGS,
  WORLD_COUNTRY_BORDERS,
  WORLD_LAND_DOTS,
} from "../lib/world-map-data";

export type ShowreelProps = {
  lang: "en" | "ar";
  showCaptions?: boolean;
  onExploreProducts?: () => void;
  onHireTalent?: () => void;
  onReplay?: () => void;
};

export const SHOWREEL_FPS = 60;
export const SHOWREEL_DURATION_SECONDS = 85;
export const SHOWREEL_DURATION_FRAMES = SHOWREEL_FPS * SHOWREEL_DURATION_SECONDS; // 5100 frames

const FONT_STACK_EN =
  'var(--font-jakarta), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_STACK_AR =
  'var(--font-plex-arabic), "IBM Plex Sans Arabic", "Noto Sans Arabic", system-ui, sans-serif';
const FONT_MONO =
  'var(--font-geist-mono), "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

/* Official Hamzah LLC Institutional Brand Palette — Strictly Zero Gradients */
const CARBON = "#120c19";
const CARBON_2 = "#170f20";
const SURFACE = "#1d1427";
const SURFACE_ACTIVE = "#261a35";
const LINE = "#2f213f";
const LINE_STRONG = "#493460";
const CHALK = "#f6f1fb";
const MUTED = "#a391b8";
const GOLD = "#ffb951";
const GOLD_INK = "#1e1425";
const LAVENDER = "#c9a6ea";
const OCEAN = "#190f26";
const LOGO_GROUND = "#35253f";

function toStaticSrc(publicPath: string): string {
  return staticFile(publicPath.replace(/^\//, ""));
}

const SHOWREEL_HUBS: Array<{
  code: string;
  lon: number;
  lat: number;
  hq?: boolean;
}> = [
  { code: "WYO HQ", lon: -104.82, lat: 41.14, hq: true },
  { code: "NYC", lon: -74.01, lat: 40.71 },
  { code: "GRU", lon: -46.63, lat: -23.55 },
  { code: "LON", lon: -0.13, lat: 51.51 },
  { code: "FRA", lon: 8.68, lat: 50.11 },
  { code: "CAI", lon: 31.24, lat: 30.04 },
  { code: "RUH", lon: 46.68, lat: 24.71, hq: true },
  { code: "KWI", lon: 47.98, lat: 29.38 },
  { code: "DXB", lon: 55.27, lat: 25.2 },
  { code: "SGP", lon: 103.82, lat: 1.35 },
];

const SHOWREEL_FLIGHT_PAIRS: Array<[number, number]> = [
  [0, 1], // Wyoming HQ -> NYC
  [1, 3], // NYC -> London
  [3, 5], // London -> Cairo
  [5, 6], // Cairo -> Riyadh
  [6, 7], // Riyadh -> Kuwait
  [6, 8], // Riyadh -> Dubai
  [3, 4], // London -> Frankfurt
  [8, 9], // Dubai -> Singapore
  [1, 2], // NYC -> Sao Paulo
];

function buildOrthographicGlobeData(rotLonDeg: number) {
  const R = 156;
  const rotRad = (rotLonDeg * Math.PI) / 180;
  const tiltRad = 0.22;
  const cosTilt = Math.cos(tiltRad);
  const sinTilt = Math.sin(tiltRad);

  const project = (lonDeg: number, latDeg: number, lift = 1) => {
    const lam = (lonDeg * Math.PI) / 180 + rotRad;
    const phi = (latDeg * Math.PI) / 180;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);
    const x0 = cosPhi * Math.sin(lam);
    const y0 = sinPhi;
    const z0 = cosPhi * Math.cos(lam);
    const y1 = y0 * cosTilt - z0 * sinTilt;
    const z1 = z0 * cosTilt + y0 * sinTilt;
    return {
      x: x0 * R * lift,
      y: -y1 * R * lift,
      z: z1,
    };
  };

  const ringsToSvgPath = (rings: [number, number][][]) => {
    const parts: string[] = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      let penDown = false;
      for (let i = 0; i < ring.length; i++) {
        const pt = project(ring[i][0], ring[i][1]);
        if (pt.z > 0.02) {
          const cmd = penDown ? "L" : "M";
          parts.push(`${cmd}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
          penDown = true;
        } else {
          penDown = false;
        }
      }
    }
    return parts.join(" ");
  };

  // Graticule (parallels every 30° & meridians every 30°)
  const graticuleParts: string[] = [];
  for (const lat of [-60, -30, 0, 30, 60]) {
    let penDown = false;
    for (let lon = -180; lon <= 180; lon += 6) {
      const pt = project(lon, lat);
      if (pt.z > 0.01) {
        graticuleParts.push(`${penDown ? "L" : "M"}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
        penDown = true;
      } else {
        penDown = false;
      }
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    let penDown = false;
    for (let lat = -75; lat <= 75; lat += 6) {
      const pt = project(lon, lat);
      if (pt.z > 0.01) {
        graticuleParts.push(`${penDown ? "L" : "M"}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
        penDown = true;
      } else {
        penDown = false;
      }
    }
  }

  // Continental land dots (single compound SVG path for 60 FPS performance)
  const dotParts: string[] = [];
  for (let i = 0; i < WORLD_LAND_DOTS.length; i += 2) {
    const pt = project(WORLD_LAND_DOTS[i][0], WORLD_LAND_DOTS[i][1]);
    if (pt.z > 0.06) {
      dotParts.push(`M${(pt.x - 1.1).toFixed(1)} ${(pt.y - 1.1).toFixed(1)}h2.2v2.2h-2.2Z`);
    }
  }

  // Great-circle flight arcs
  const arcPaths: string[] = [];
  for (const [aIdx, bIdx] of SHOWREEL_FLIGHT_PAIRS) {
    const a = SHOWREEL_HUBS[aIdx];
    const b = SHOWREEL_HUBS[bIdx];
    const aLon = (a.lon * Math.PI) / 180;
    const aLat = (a.lat * Math.PI) / 180;
    const bLon = (b.lon * Math.PI) / 180;
    const bLat = (b.lat * Math.PI) / 180;

    const ax = Math.cos(aLat) * Math.sin(aLon);
    const ay = Math.sin(aLat);
    const az = Math.cos(aLat) * Math.cos(aLon);

    const bx = Math.cos(bLat) * Math.sin(bLon);
    const by = Math.sin(bLat);
    const bz = Math.cos(bLat) * Math.cos(bLon);

    const dot = Math.max(-1, Math.min(1, ax * bx + ay * by + az * bz));
    const omega = Math.acos(dot);
    const sinOmega = Math.sin(omega);

    const segs: string[] = [];
    let penDown = false;
    const steps = 28;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      let ux: number;
      let uy: number;
      let uz: number;
      if (sinOmega < 1e-4) {
        ux = ax;
        uy = ay;
        uz = az;
      } else {
        const w1 = Math.sin((1 - t) * omega) / sinOmega;
        const w2 = Math.sin(t * omega) / sinOmega;
        ux = w1 * ax + w2 * bx;
        uy = w1 * ay + w2 * by;
        uz = w1 * az + w2 * bz;
      }
      // Rotate around Y by rotRad, then X by tiltRad
      const cosR = Math.cos(rotRad);
      const sinR = Math.sin(rotRad);
      const rx = ux * cosR + uz * sinR;
      const rz = -ux * sinR + uz * cosR;
      const ry1 = uy * cosTilt - rz * sinTilt;
      const rz1 = rz * cosTilt + uy * sinTilt;
      if (rz1 > 0.02) {
        const lift = 1 + Math.sin(Math.PI * t) * 0.075;
        const sx = rx * R * lift;
        const sy = -ry1 * R * lift;
        segs.push(`${penDown ? "L" : "M"}${sx.toFixed(1)} ${sy.toFixed(1)}`);
        penDown = true;
      } else {
        penDown = false;
      }
    }
    if (segs.length > 1) {
      arcPaths.push(segs.join(" "));
    }
  }

  const visibleHubs = SHOWREEL_HUBS.map((hub) => {
    const pt = project(hub.lon, hub.lat, 1.008);
    return { ...hub, ...pt };
  }).filter((h) => h.z > 0.05);

  return {
    R,
    graticulePath: graticuleParts.join(" "),
    coastlinePath: ringsToSvgPath(WORLD_COASTLINE_RINGS),
    bordersPath: ringsToSvgPath(WORLD_COUNTRY_BORDERS),
    landDotsPath: dotParts.join(""),
    arcPaths,
    visibleHubs,
  };
}

/* -------------------------------------------------------------------------- */
/*  Architectural SVG Blueprint Grid (Zero CSS Gradients)                      */
/* -------------------------------------------------------------------------- */
function BlueprintBackdrop() {
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <pattern id="swiss-blueprint" width="96" height="96" patternUnits="userSpaceOnUse">
          <path d="M 96 0 L 0 0 0 96" fill="none" stroke="#1e142b" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1920" height="1080" fill="url(#swiss-blueprint)" />
      {/* Outer Institutional Frame & Brand Gold Crosshairs */}
      <rect x="64" y="52" width="1792" height="976" fill="none" stroke={LINE} strokeWidth="1.5" />
      {[
        [64, 52],
        [1856, 52],
        [64, 1028],
        [1856, 1028],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke={GOLD} strokeWidth="1.5" />
          <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 8} stroke={GOLD} strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene 1 (0:00 – 0:10 | Frames 0 – 600): Global Engine & Real World Globe  */
/* -------------------------------------------------------------------------- */
function SceneOneGlobalEngine({ lang }: { lang: "en" | "ar" }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isAr = lang === "ar";

  const headlineText = isAr
    ? "شركة حمزة (Hamzah LLC) — هندسة برمجية مؤسسية ونخبة المواهب العالمية."
    : "Hamzah LLC — Institutional Software Engineering & Global Talent.";
  const words = headlineText.split(" ");

  const fadeOut = interpolate(frame, [555, 600], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smoothly rotates from MENA & Europe (+32°E) across the Atlantic to Americas (-46°W)
  const rotLonDeg = -32 + frame * 0.13;
  const globe = buildOrthographicGlobeData(rotLonDeg);

  const counterProgress = interpolate(frame, [110, 400], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const engineersCount = Math.round(counterProgress * 1000);
  const countriesCount = Math.round(counterProgress * 80);
  const matchHours = Math.max(24, Math.round(72 - counterProgress * 48));
  const successPct = Math.round(counterProgress * 98);

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOut,
        padding: "84px 104px 104px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Telemetry Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${LINE}`,
          paddingBottom: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ width: 10, height: 10, backgroundColor: GOLD }} />
          <span
            style={{
              fontFamily: isAr ? FONT_STACK_AR : FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: CHALK,
              letterSpacing: isAr ? 0 : "0.14em",
            }}
          >
            {isAr
              ? "01 / المحرك العالمي للمواهب والأنظمة المؤسسية"
              : "01 / GLOBAL ENGINEERING & VENTURE ARCHITECTURE"}
          </span>
        </div>

        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 17,
            color: LAVENDER,
            direction: "ltr",
          }}
        >
          WYOMING, USA · RIYADH · KUWAIT · LONDON · 80+ COUNTRIES
        </span>
      </div>

      {/* Center 7/5 Architectural Split */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.18fr 0.82fr",
          alignItems: "center",
          gap: 56,
        }}
      >
        <div dir={isAr ? "rtl" : "ltr"}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 16px",
              fontSize: isAr ? 58 : 64,
              fontWeight: 700,
              lineHeight: isAr ? 1.24 : 1.04,
              letterSpacing: isAr ? 0 : "-0.04em",
              color: CHALK,
            }}
          >
            {words.map((word, idx) => {
              const wProgress = spring({
                frame: frame - idx * 4,
                fps,
                config: { damping: 20, stiffness: 140 },
              });
              return (
                <span
                  key={`${word}-${idx}`}
                  style={{
                    display: "inline-block",
                    opacity: wProgress,
                    transform: `translateY(${(1 - wProgress) * 28}px)`,
                    color: idx < 2 ? GOLD : CHALK,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>

          <p
            style={{
              marginTop: 28,
              fontSize: 25,
              lineHeight: 1.5,
              color: MUTED,
              maxWidth: 880,
              opacity: interpolate(frame, [40, 90], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {isAr
              ? "ابنِ منتجك مع فريق ينجز بسرعة ويتوسع بثبات — نخبة أفضل 3% من المهندسين خلال 24 ساعة و10 منصات برمجية جاهزة للإطلاق."
              : "Top 3% pre-vetted remote engineers matched in 24 hours alongside 10 production-grade enterprise and consumer platforms."}
          </p>
        </div>

        {/* Real World 3D Orthographic Continent Globe (Natural Earth Vectors) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `1px solid ${LINE_STRONG}`,
            backgroundColor: CARBON_2,
            height: 440,
            position: "relative",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: 16,
              left: 20,
              fontFamily: FONT_MONO,
              fontSize: 13,
              color: GOLD,
              letterSpacing: "0.12em",
            }}
          >
            WORLD MAP // 80+ COUNTRIES
          </span>
          <span
            style={{
              position: "absolute",
              bottom: 14,
              right: 20,
              fontFamily: FONT_MONO,
              fontSize: 12,
              color: MUTED,
              letterSpacing: "0.1em",
            }}
          >
            NATURAL EARTH 110M · GEODESIC
          </span>
          <svg width="440" height="400" viewBox="-220 -200 440 400">
            {/* Solid Aubergine Ocean Sphere */}
            <circle cx="0" cy="0" r={globe.R} fill={OCEAN} stroke={LINE_STRONG} strokeWidth="1.8" />

            {/* Outer Precision Orbital Ring */}
            <circle
              cx="0"
              cy="0"
              r={globe.R + 14}
              fill="none"
              stroke={LINE}
              strokeWidth="1"
              strokeDasharray="6 6"
            />

            {/* 30° Latitude / Longitude Graticule */}
            <path d={globe.graticulePath} fill="none" stroke="#312046" strokeWidth="0.9" />

            {/* Continental Landmass Dot Matrix */}
            <path d={globe.landDotsPath} fill="#9c72c7" opacity={0.55} />

            {/* Sovereign Country Borders */}
            <path d={globe.bordersPath} fill="none" stroke="#6a3796" strokeWidth="0.85" />

            {/* Crisp Real Continent & Island Coastlines */}
            <path d={globe.coastlinePath} fill="none" stroke={LAVENDER} strokeWidth="1.45" />

            {/* Great-Circle Geodesic Flight Arcs + Traveling Gold Signal Packets */}
            {globe.arcPaths.map((d, idx) => {
              const dashOffset = 320 - ((frame * 3.6 + idx * 55) % 320);
              return (
                <g key={idx}>
                  <path d={d} fill="none" stroke="#6a3796" strokeWidth="1.2" opacity={0.75} />
                  <path
                    d={d}
                    fill="none"
                    stroke={GOLD}
                    strokeWidth="2.3"
                    strokeDasharray="34 286"
                    strokeDashoffset={dashOffset}
                  />
                </g>
              );
            })}

            {/* Real [lon, lat] Global Hub Beacons & City Codes */}
            {globe.visibleHubs.map((hub) => {
              const pulse = ((frame * 0.03 + (hub.hq ? 0 : 0.4)) % 1);
              const pulseR = 5 + pulse * 13;
              return (
                <g key={hub.code} transform={`translate(${hub.x.toFixed(1)}, ${hub.y.toFixed(1)})`}>
                  <circle
                    r={pulseR}
                    fill="none"
                    stroke={GOLD}
                    strokeWidth="1.1"
                    opacity={(1 - pulse) * 0.75}
                  />
                  <circle
                    r={hub.hq ? 4.5 : 3.4}
                    fill={hub.hq ? GOLD : "#ffffff"}
                    stroke={CARBON}
                    strokeWidth="1.2"
                  />
                  {hub.z > 0.32 ? (
                    <text
                      x={7}
                      y={-5}
                      fill={hub.hq ? GOLD : CHALK}
                      fontFamily={FONT_MONO}
                      fontSize={hub.hq ? "11" : "9.5"}
                      fontWeight="700"
                    >
                      {hub.code}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Bottom 5-Column Swiss Metrics Ledger */}
      <div
        dir={isAr ? "rtl" : "ltr"}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          border: `1px solid ${LINE}`,
          backgroundColor: SURFACE,
          marginBottom: 24,
        }}
      >
        {[
          {
            idx: "01",
            val: `${engineersCount.toLocaleString("en-US")}+`,
            label: isAr ? "مهندس ومتخصص تقني" : "Pre-Vetted Engineers",
          },
          {
            idx: "02",
            val: `${countriesCount}+`,
            label: isAr ? "دولة حول العالم" : "Countries Connected",
          },
          {
            idx: "03",
            val: `${matchHours}h`,
            label: isAr ? "سرعة أول ترشيح" : "First Candidate Match",
          },
          {
            idx: "04",
            val: `${successPct}%`,
            label: isAr ? "نسبة نجاح العملاء" : "Client Success Rate",
          },
          {
            idx: "05",
            val: "10",
            label: isAr ? "منصات برمجية رائدة" : "Flagship Platforms",
          },
        ].map((stat, idx) => {
          const cardIn = spring({
            frame: frame - 90 - idx * 8,
            fps,
            config: { damping: 20, stiffness: 130 },
          });
          return (
            <div
              key={stat.idx}
              style={{
                opacity: cardIn,
                padding: "20px 24px",
                borderRight: !isAr && idx < 4 ? `1px solid ${LINE}` : undefined,
                borderLeft: isAr && idx < 4 ? `1px solid ${LINE}` : undefined,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  color: GOLD,
                  marginBottom: 8,
                }}
              >
                [{stat.idx}]
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 40,
                  fontWeight: 700,
                  color: CHALK,
                  direction: "ltr",
                  textAlign: isAr ? "right" : "left",
                }}
              >
                {stat.val}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 17,
                  fontWeight: 500,
                  color: MUTED,
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene 2 (0:10 – 0:25 | Frames 600 – 1500): 8 Core Services Matrix          */
/* -------------------------------------------------------------------------- */
function SceneTwoServicesBento({ lang }: { lang: "en" | "ar" }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isAr = lang === "ar";

  const enterOpacity = interpolate(frame, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [855, 900], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeServiceIndex = Math.min(7, Math.floor(frame / 108));

  return (
    <AbsoluteFill
      dir={isAr ? "rtl" : "ltr"}
      style={{
        opacity: enterOpacity * exitOpacity,
        padding: "84px 104px 108px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderBottom: `1px solid ${LINE}`,
          paddingBottom: 22,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: isAr ? FONT_STACK_AR : FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: MUTED,
              letterSpacing: isAr ? 0 : "0.14em",
            }}
          >
            {isAr ? "02 / مصفوفة القدرات الهندسية الثماني" : "02 / 8 CORE ENGINEERING CAPABILITIES"}
          </div>
          <h2
            style={{
              marginTop: 10,
              fontSize: 48,
              fontWeight: 700,
              color: CHALK,
              letterSpacing: isAr ? 0 : "-0.035em",
            }}
          >
            {isAr
              ? "بيت برمجيات متكامل ومحرك للمواهب العالمية"
              : "Full-Spectrum Software House, Cloud & AI Architecture"}
          </h2>
        </div>

        <div
          style={{
            padding: "10px 20px",
            border: `1px solid ${GOLD}`,
            backgroundColor: GOLD,
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            color: GOLD_INK,
            direction: "ltr",
          }}
        >
          CAPABILITY 0{activeServiceIndex + 1} / 08
        </div>
      </div>

      {/* Sharp 4x2 Swiss Architectural Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
          backgroundColor: LINE,
          border: `1px solid ${LINE}`,
          marginTop: 28,
          flex: 1,
          marginBottom: 18,
        }}
      >
        {coreServicesSuite.map((service, idx) => {
          const cardAppear = spring({
            frame: frame - idx * 7,
            fps,
            config: { damping: 20, stiffness: 140 },
          });
          const isFocused = idx === activeServiceIndex;
          const hasActivated = idx <= activeServiceIndex;

          return (
            <div
              key={service.id}
              style={{
                opacity: cardAppear,
                backgroundColor: isFocused ? SURFACE_ACTIVE : CARBON_2,
                padding: "28px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
              }}
            >
              {isFocused ? (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    backgroundColor: GOLD,
                  }}
                />
              ) : null}

              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 19,
                      fontWeight: 700,
                      color: isFocused ? GOLD : LAVENDER,
                    }}
                  >
                    [{service.index}]
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      fontSize: 13,
                      fontFamily: FONT_MONO,
                      fontWeight: 700,
                      backgroundColor: isFocused ? GOLD : SURFACE,
                      border: `1px solid ${isFocused ? GOLD : LINE}`,
                      color: isFocused ? GOLD_INK : MUTED,
                    }}
                  >
                    {isFocused ? (isAr ? "نشط" : "ACTIVE") : "READY"}
                  </span>
                </div>

                <h3
                  style={{
                    marginTop: 20,
                    fontSize: 26,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: CHALK,
                  }}
                >
                  {service.title[lang]}
                </h3>

                {/* Solid Brand Gold Progress Bar */}
                <div
                  style={{
                    marginTop: 18,
                    height: 3,
                    backgroundColor: LINE,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${hasActivated ? (isFocused ? 90 : 100) : 20}%`,
                      backgroundColor: isFocused ? GOLD : LAVENDER,
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 18 }} dir="ltr">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "5px 10px",
                      fontSize: 14,
                      fontFamily: FONT_MONO,
                      fontWeight: 500,
                      backgroundColor: CARBON,
                      border: `1px solid ${LINE}`,
                      color: isFocused ? CHALK : MUTED,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scenes 3 & 4: Real-Image Product Dossier Slides (01–10)                    */
/* -------------------------------------------------------------------------- */
function ProductSpotlightSlide({
  product,
  lang,
  actLabel,
}: {
  product: ProductRecord;
  lang: "en" | "ar";
  actLabel: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isAr = lang === "ar";

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 130 },
  });
  const fadeOut = interpolate(frame, [268, 300], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imageScale = interpolate(frame, [0, 300], [1, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const domainDisplay = product.liveDomain ?? `hamzahllc.com/products/${product.id}`;

  return (
    <AbsoluteFill
      dir={isAr ? "rtl" : "ltr"}
      style={{
        opacity: enterSpring * fadeOut,
        padding: "84px 104px 108px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Institutional Coordinate Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${LINE}`,
          paddingBottom: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              padding: "6px 16px",
              backgroundColor: GOLD,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: GOLD_INK,
              direction: "ltr",
            }}
          >
            PLATFORM {product.index} / 10
          </span>
          <span
            style={{
              fontFamily: isAr ? FONT_STACK_AR : FONT_MONO,
              fontSize: 18,
              fontWeight: 500,
              color: LAVENDER,
            }}
          >
            {actLabel}
          </span>
        </div>

        {/* Sharp 01..10 Progress Blocks */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }} dir="ltr">
          {productsSuite.map((item) => {
            const current = item.id === product.id;
            return (
              <span
                key={item.id}
                style={{
                  width: current ? 36 : 14,
                  height: 8,
                  backgroundColor: current ? GOLD : LINE_STRONG,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Main 5/7 Architectural Dossier Split: Spec Sheet + Real Product Website Frame */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.88fr 1.12fr",
          gap: 48,
          alignItems: "center",
          flex: 1,
          marginTop: 22,
          marginBottom: 16,
        }}
      >
        {/* Left: Product Specification */}
        <div style={{ transform: `translateY(${(1 - enterSpring) * 24}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {product.logoSrc ? (
              <div
                style={{
                  width: 52,
                  height: 52,
                  backgroundColor: "#ffffff",
                  border: `1px solid ${LINE_STRONG}`,
                  padding: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Img
                  src={toStaticSrc(product.logoSrc)}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
            ) : null}
            <div>
              <div
                style={{
                  fontFamily: isAr ? FONT_STACK_AR : FONT_MONO,
                  fontSize: 16,
                  fontWeight: 600,
                  color: MUTED,
                  textTransform: "uppercase",
                  letterSpacing: isAr ? 0 : "0.1em",
                }}
              >
                {product.category[lang]}
              </div>
              <h2
                style={{
                  marginTop: 4,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: isAr ? 0 : "-0.035em",
                  color: CHALK,
                }}
              >
                {product.title[lang]}
              </h2>
            </div>
          </div>

          <p
            style={{
              marginTop: 20,
              fontSize: 23,
              lineHeight: 1.48,
              color: MUTED,
            }}
          >
            {product.summary[lang]}
          </p>

          {/* 4-Row Architectural Spec Table */}
          <div
            style={{
              marginTop: 26,
              border: `1px solid ${LINE}`,
              backgroundColor: SURFACE,
            }}
          >
            {product.features.map((feat, fIdx) => {
              const fIn = spring({
                frame: frame - 14 - fIdx * 6,
                fps,
                config: { damping: 20, stiffness: 140 },
              });
              return (
                <div
                  key={feat.en}
                  style={{
                    opacity: fIn,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "14px 20px",
                    borderBottom: fIdx < 3 ? `1px solid ${LINE}` : undefined,
                    fontSize: 20,
                    fontWeight: 500,
                    color: CHALK,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: MUTED,
                    }}
                  >
                    0{fIdx + 1}
                  </span>
                  <span>{feat[lang]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Real Product Website / Photography Viewport */}
        <div
          style={{
            border: `1px solid ${LINE_STRONG}`,
            backgroundColor: SURFACE,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Browser Chrome Bar */}
          <div
            dir="ltr"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 18px",
              backgroundColor: CARBON_2,
              borderBottom: `1px solid ${LINE}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 9, height: 9, border: `1px solid ${LINE_STRONG}` }} />
              <span style={{ width: 9, height: 9, border: `1px solid ${LINE_STRONG}` }} />
              <span style={{ width: 9, height: 9, border: `1px solid ${LINE_STRONG}` }} />
              <span
                style={{
                  marginLeft: 12,
                  padding: "4px 12px",
                  border: `1px solid ${LINE}`,
                  backgroundColor: CARBON,
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  color: CHALK,
                }}
              >
                {domainDisplay}
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: product.liveUrl ? "#10b981" : MUTED,
              }}
            >
              {product.liveUrl ? "● LIVE PRODUCTION" : "■ ENTERPRISE SUITE"}
            </span>
          </div>

          {/* Authentic Product Photography */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 500,
              overflow: "hidden",
              backgroundColor: CARBON,
            }}
          >
            <Img
              src={toStaticSrc(product.imageSrc)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${imageScale})`,
              }}
            />
          </div>

          {/* Bottom Telemetry Bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderTop: `1px solid ${LINE}`,
              backgroundColor: CARBON_2,
              fontFamily: FONT_MONO,
              fontSize: 15,
            }}
          >
            <div
              style={{
                padding: "12px 18px",
                display: "flex",
                justifyContent: "space-between",
                borderRight: !isAr ? `1px solid ${LINE}` : undefined,
                borderLeft: isAr ? `1px solid ${LINE}` : undefined,
              }}
            >
              <span style={{ color: MUTED }}>{product.highlights.metricLabel[lang]}</span>
              <span style={{ color: CHALK, fontWeight: 700 }}>{product.highlights.metric}</span>
            </div>
            <div
              style={{
                padding: "12px 18px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: MUTED }}>{isAr ? "المنصة" : "ARCHITECTURE"}</span>
              <span style={{ color: CHALK, fontWeight: 600 }}>
                {product.highlights.platformTag[lang]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene 5 (1:15 – 1:25 | Frames 4500 – 5100): Institutional Finale           */
/* -------------------------------------------------------------------------- */
function SceneFiveGrandFinale({
  lang,
  onExploreProducts,
  onHireTalent,
  onReplay,
}: {
  lang: "en" | "ar";
  onExploreProducts?: () => void;
  onHireTalent?: () => void;
  onReplay?: () => void;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isAr = lang === "ar";

  const appear = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  return (
    <AbsoluteFill
      dir={isAr ? "rtl" : "ltr"}
      style={{
        opacity: appear,
        padding: "96px 120px 116px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      {/* Official Hamzah LLC Aubergine (#35253F) Brand Mark */}
      <div
        style={{
          width: 96,
          height: 96,
          backgroundColor: LOGO_GROUND,
          border: `1px solid ${LINE_STRONG}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${appear})`,
        }}
      >
        <svg width="62" height="62" viewBox={MARK_VIEWBOX}>
          <path d={FRONT_LEAF.d} fill="#fefefe" transform={FRONT_LEAF.transform} />
          <path d={BACK_LEAF.d} fill="#fefefe" fillOpacity={0.88} transform={BACK_LEAF.transform} />
        </svg>
      </div>

      <div
        style={{
          marginTop: 28,
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.18em",
          color: GOLD,
          direction: "ltr",
        }}
      >
        HAMZAH LLC · WYOMING, USA · HAMZAHLLC.COM
      </div>

      <h2
        style={{
          marginTop: 18,
          maxWidth: 1320,
          fontSize: isAr ? 58 : 64,
          fontWeight: 700,
          lineHeight: isAr ? 1.22 : 1.05,
          letterSpacing: isAr ? 0 : "-0.04em",
          color: CHALK,
        }}
      >
        {isAr
          ? "ابنِ منتجك مع فريق ينجز بسرعة ويتوسع بثبات."
          : "Build your product with a team that ships fast and scales cleanly."}
      </h2>

      <p
        style={{
          marginTop: 20,
          fontSize: 25,
          color: MUTED,
          maxWidth: 960,
        }}
      >
        {isAr
          ? "1,000+ مهندس من نخبة الـ 3% · ترشيح خلال 24 ساعة · 10 منصات مؤسسية وحية جاهزة للإطلاق"
          : "1,000+ Top 3% Remote Engineers · 24h Candidate Match · 10 Production Platforms"}
      </p>

      {/* Sharp Corporate Action Buttons */}
      <div
        style={{
          marginTop: 44,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <button
          type="button"
          onClick={onExploreProducts}
          style={{
            cursor: "pointer",
            padding: "18px 34px",
            borderRadius: 2,
            border: `1px solid ${GOLD}`,
            backgroundColor: GOLD,
            color: GOLD_INK,
            fontSize: 20,
            fontWeight: 700,
            fontFamily: isAr ? FONT_STACK_AR : FONT_STACK_EN,
          }}
        >
          {isAr ? "استكشف المنصات العشر" : "Explore All 10 Platforms"}
        </button>

        <button
          type="button"
          onClick={onHireTalent}
          style={{
            cursor: "pointer",
            padding: "18px 34px",
            borderRadius: 2,
            border: `1px solid ${LINE_STRONG}`,
            backgroundColor: SURFACE,
            color: CHALK,
            fontSize: 20,
            fontWeight: 700,
            fontFamily: isAr ? FONT_STACK_AR : FONT_STACK_EN,
          }}
        >
          {isAr ? "وظّف مواهب تقنية خلال 24 ساعة" : "Hire Elite Talent in 24h"}
        </button>

        <button
          type="button"
          onClick={onReplay}
          style={{
            cursor: "pointer",
            padding: "18px 26px",
            borderRadius: 2,
            border: `1px solid ${LINE}`,
            backgroundColor: CARBON_2,
            color: MUTED,
            fontSize: 19,
            fontWeight: 600,
            fontFamily: isAr ? FONT_STACK_AR : FONT_MONO,
          }}
        >
          {isAr ? "↻ إعادة العرض" : "↻ REPLAY"}
        </button>
      </div>
    </AbsoluteFill>
  );
}

/* -------------------------------------------------------------------------- */
/*  Synchronized Bilingual Caption Bar                                         */
/* -------------------------------------------------------------------------- */
function CaptionOverlay({ lang }: { lang: "en" | "ar" }) {
  const frame = useCurrentFrame();
  const isAr = lang === "ar";

  let caption = "";
  if (frame < 240) {
    caption = isAr
      ? "شركة حمزة (Hamzah LLC): بيت برمجيات عالمي واستوديو منصات رقمية مؤسسية."
      : "Hamzah LLC: Institutional software house, global remote talent engine & venture studio.";
  } else if (frame < 600) {
    caption = isAr
      ? "أكثر من 1,000 مهندس من نخبة الـ 3% في 80+ دولة جاهزون للانضمام خلال 24 ساعة."
      : "1,000+ top 3% engineers across 80+ countries matched to your time zone in 24 hours.";
  } else if (frame < 1500) {
    caption = isAr
      ? "8 قدرات هندسية متكاملة: من تعزيز الفرق وتطوير البرمجيات إلى السحابة والذكاء الاصطناعي."
      : "8 core capabilities: Staff Augmentation, Software Dev, UI/UX, Cloud/DevOps, AI, Branding, QA & Consultancy.";
  } else if (frame < 2700) {
    const idx = Math.min(3, Math.floor((frame - 1500) / 300));
    const p = productsSuite[idx];
    caption = isAr
      ? `الأنظمة المؤسسية (${p.index}/10): ${p.title.ar} — ${p.summary.ar}`
      : `Enterprise Suite (${p.index}/10): ${p.title.en} — ${p.summary.en}`;
  } else if (frame < 4500) {
    const idx = Math.min(9, 4 + Math.floor((frame - 2700) / 300));
    const p = productsSuite[idx];
    caption = isAr
      ? `المنصات الحية الرائدة (${p.index}/10): ${p.title.ar} — ${p.category.ar}`
      : `Live Venture (${p.index}/10): ${p.title.en} (${p.liveDomain}) — ${p.category.en}`;
  } else {
    caption = isAr
      ? "احجز استشارتك اليوم: وظّف نخبة المهندسين أو أطلق منصتك القادمة مع Hamzah LLC."
      : "Engage Hamzah LLC: Hire senior engineers in 24h or schedule a live walkthrough of our 10 platforms.";
  }

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      style={{
        position: "absolute",
        bottom: 18,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          maxWidth: 1480,
          padding: "8px 24px",
          backgroundColor: CARBON_2,
          border: `1px solid ${LINE_STRONG}`,
          fontSize: 19,
          fontWeight: 500,
          color: CHALK,
          textAlign: "center",
        }}
      >
        {caption}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Root Composition (1920x1080 @ 60 FPS, 5100 frames = 85s)                   */
/* -------------------------------------------------------------------------- */
export const HamzahShowreelComposition: React.FC<ShowreelProps> = ({
  lang = "en",
  showCaptions = true,
  onExploreProducts,
  onHireTalent,
  onReplay,
}) => {
  const isAr = lang === "ar";
  const enterpriseProducts = productsSuite.slice(0, 4);
  const flagshipProducts = productsSuite.slice(4, 10);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CARBON,
        fontFamily: isAr ? FONT_STACK_AR : FONT_STACK_EN,
        color: CHALK,
        overflow: "hidden",
      }}
    >
      <BlueprintBackdrop />

      {/* Scene 1 (0:00 – 0:10): Global Engine */}
      <Sequence from={0} durationInFrames={600} name="01-Global-Engine">
        <SceneOneGlobalEngine lang={lang} />
      </Sequence>

      {/* Scene 2 (0:10 – 0:25): 8 Core Services Matrix */}
      <Sequence from={600} durationInFrames={900} name="02-Eight-Services">
        <SceneTwoServicesBento lang={lang} />
      </Sequence>

      {/* Scene 3 (0:25 – 0:45): Core Enterprise Platforms 01–04 */}
      {enterpriseProducts.map((product, i) => (
        <Sequence
          key={product.id}
          from={1500 + i * 300}
          durationInFrames={300}
          name={`Product-${product.index}-${product.id}`}
        >
          <ProductSpotlightSlide
            product={product}
            lang={lang}
            actLabel={
              isAr
                ? "الأنظمة المؤسسية الأساسية (01–04)"
                : "PART A · CORE ENTERPRISE SUITE (01–04)"
            }
          />
        </Sequence>
      ))}

      {/* Scene 4 (0:45 – 1:15): 6 Live Flagship Ventures 05–10 */}
      {flagshipProducts.map((product, i) => (
        <Sequence
          key={product.id}
          from={2700 + i * 300}
          durationInFrames={300}
          name={`Product-${product.index}-${product.id}`}
        >
          <ProductSpotlightSlide
            product={product}
            lang={lang}
            actLabel={
              isAr
                ? "المنصات الحية الرائدة (05–10)"
                : "PART B · LIVE FLAGSHIP VENTURES (05–10)"
            }
          />
        </Sequence>
      ))}

      {/* Scene 5 (1:15 – 1:25): Institutional Finale */}
      <Sequence from={4500} durationInFrames={600} name="05-Grand-Finale">
        <SceneFiveGrandFinale
          lang={lang}
          onExploreProducts={onExploreProducts}
          onHireTalent={onHireTalent}
          onReplay={onReplay}
        />
      </Sequence>

      {showCaptions ? <CaptionOverlay lang={lang} /> : null}
    </AbsoluteFill>
  );
};
