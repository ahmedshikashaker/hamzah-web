import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BACK_LEAF, FRONT_LEAF, LOGO_GROUND } from "@/components/brand/mark";
import { hero } from "@/lib/content";
import { locales } from "@/lib/i18n/config";

export const alt = "Hamzah LLC — Elite Remote Talent";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const capabilities = ["Staff Augmentation", "Software Development", "UI/UX Design", "Cloud & DevOps"];

/**
 * Social card in the brand system: aubergine ground, gold accent, official mark,
 * set in the brand typeface (Plus Jakarta Sans, OFL — see assets/fonts/OFL.txt).
 * Copy stays in Latin script for both locales: the embedded subset is Latin-only.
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
          padding: "72px 80px",
          color: "#ffffff",
          backgroundColor: "#1e1425",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(167,111,217,0.55) 0%, rgba(167,111,217,0) 45%), radial-gradient(circle at 6% 100%, rgba(255,185,81,0.28) 0%, rgba(255,185,81,0) 42%), linear-gradient(160deg, #1e1425 0%, #2a1d33 50%, #3b1858 100%)",
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 500,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="76" height="76" viewBox="0 0 1000 1000">
            <rect width="1000" height="1000" rx="80" fill={LOGO_GROUND} />
            <path d={FRONT_LEAF.d} fill="#FEFEFE" transform={FRONT_LEAF.transform} />
            <path d={BACK_LEAF.d} fill="#FEFEFE" transform={BACK_LEAF.transform} />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>Hamzah LLC</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, color: "#FFCD80", letterSpacing: 6, textTransform: "uppercase" }}>
            Global technology talent
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -3.2,
            }}
          >
            <span>{hero.headline}</span>
            <span style={{ color: "#FFB951" }}>{hero.headlineAccent}</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 25, color: "rgba(255,255,255,0.74)" }}>
          {capabilities.map((item, i) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              {i > 0 ? <div style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: "#FFB951" }} /> : null}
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
