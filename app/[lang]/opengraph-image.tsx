import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BACK_LEAF, FRONT_LEAF } from "@/components/brand/mark";
import { hero } from "@/lib/content";
import { locales } from "@/lib/i18n/config";

export const alt = "Hamzah LLC — Institutional Software Engineering & Global Talent";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const capabilities = [
  "1,000+ Engineers",
  "80+ Countries",
  "24h Match SLA",
  "10 Platforms",
];

/**
 * Corporate OpenGraph social card: Official Hamzah LLC Aubergine (#120c19) Swiss architectural frame,
 * crisp chalk typography, official #35253F logo mark & solid #FFB951 Gold accent — strictly zero gradients.
 */
export default async function OpenGraphImage() {
  const [medium, extraBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/PlusJakartaSans-Medium.woff")),
    readFile(join(process.cwd(), "assets/fonts/PlusJakartaSans-ExtraBold.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          color: "#f6f1fb",
          backgroundColor: "#120c19",
          border: "1px solid #2f213f",
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #2f213f",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width="64" height="64" viewBox="0 0 1000 1000">
              <rect width="1000" height="1000" fill="#35253f" />
              <path d={FRONT_LEAF.d} fill="#fefefe" transform={FRONT_LEAF.transform} />
              <path d={BACK_LEAF.d} fill="#fefefe" fillOpacity={0.88} transform={BACK_LEAF.transform} />
            </svg>
            <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1, color: "#ffffff" }}>
              Hamzah LLC
            </div>
          </div>
          <div style={{ fontSize: 20, color: "#c9a6ea", letterSpacing: 3 }}>
            WYOMING, USA · HAMZAHLLC.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 20,
              color: "#ffb951",
              letterSpacing: 5,
              textTransform: "uppercase",
            }}
          >
            GLOBAL TALENT · SOFTWARE HOUSE · VENTURE STUDIO
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: -2.8,
              color: "#ffffff",
            }}
          >
            <span>{hero.headline}</span>
            <span style={{ color: "#ffb951" }}>{hero.headlineAccent}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2f213f",
            paddingTop: "24px",
            fontSize: 22,
            color: "#f6f1fb",
          }}
        >
          {capabilities.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "8px 18px",
                border: "1px solid #493460",
                backgroundColor: "#1d1427",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plus Jakarta Sans", data: medium, weight: 500, style: "normal" },
        { name: "Plus Jakarta Sans", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
