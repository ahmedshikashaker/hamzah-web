import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BACK_LEAF, FRONT_LEAF, MARK_VIEWBOX } from "@/components/brand/mark";
import { locales } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site";

export const alt = "Hamzah LLC — Software for every hour of the day";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const PAPER = "#f6f1e9";
const GOLD = "#ffb951";

/**
 * The share card is the film's first frame: dawn over Kuwait City, the clock,
 * and the line. Copy stays Latin for both locales — no Arabic face is embedded.
 */
export default async function OpenGraphImage() {
  // Literal paths, so the build traces these four files and not the whole project.
  const [serif, serifItalic, sans, frame] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Fraunces-DisplayLight.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Fraunces-DisplayLightItalic.ttf")),
    readFile(join(process.cwd(), "assets/fonts/PlusJakartaSans-Medium.woff")),
    readFile(join(process.cwd(), "public/film/dawn-poster.jpg")),
  ]);
  const dawn = `data:image/jpeg;base64,${frame.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#1a1021",
          color: PAPER,
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        <img src={dawn} alt="" width={1200} height={675} style={{ position: "absolute", top: -22, left: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage:
              "linear-gradient(to top, rgba(26,16,33,0.92) 0%, rgba(26,16,33,0.55) 42%, rgba(26,16,33,0.18) 70%, rgba(26,16,33,0.5) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "52px 64px 56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <svg width="58" height="34" viewBox={MARK_VIEWBOX}>
                <path d={FRONT_LEAF.d} fill={PAPER} transform={FRONT_LEAF.transform} />
                <path d={BACK_LEAF.d} fill={PAPER} transform={BACK_LEAF.transform} />
              </svg>
              <div style={{ fontSize: 32, letterSpacing: -0.4 }}>{siteConfig.short}</div>
            </div>
            <div style={{ fontSize: 19, letterSpacing: 3.4, opacity: 0.82 }}>HAMZAHLLC.COM</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21, letterSpacing: 3.6 }}>
              <div style={{ width: 15, height: 15, borderRadius: 15, backgroundColor: GOLD }} />
              <div style={{ fontFamily: "Fraunces", fontSize: 30, letterSpacing: -0.5 }}>05:47</div>
              <div>KUWAIT CITY</div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 18,
                fontFamily: "Fraunces",
                fontSize: 112,
                lineHeight: 0.96,
                letterSpacing: -3.6,
              }}
            >
              <div>Software for every</div>
              <div style={{ display: "flex" }}>
                <span style={{ fontStyle: "italic", color: GOLD, marginRight: 26 }}>hour</span>
                <span>of the day.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: serif, weight: 300, style: "normal" },
        { name: "Fraunces", data: serifItalic, weight: 300, style: "italic" },
        { name: "Plus Jakarta Sans", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
