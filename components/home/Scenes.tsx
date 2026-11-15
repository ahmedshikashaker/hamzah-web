import Image from "next/image";
import Link from "next/link";
import { Ground } from "@/components/day/Ground";
import { MomentVideo } from "@/components/film/MomentVideo";
import { Arrow, ArrowOut } from "@/components/ui/Lines";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { momentPoster, momentVideo, shortName, type Product } from "@/lib/products";

type DayCopy = Messages["day"];

/** Product identity: its own mark where it has one, its name, what kind of thing it is. */
export function ProductLockup({ product, lang, className = "" }: { product: Product; lang: Locale; className?: string }) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {product.logo ? (
        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[0.7rem] bg-white p-1.5">
          <Image src={product.logo} alt="" width={72} height={72} className="h-full w-full object-contain" />
        </span>
      ) : (
        <span className="time grid h-12 w-12 shrink-0 place-items-center rounded-[0.7rem] border border-line text-[1.05rem]">
          {product.index}
        </span>
      )}
      <p className="min-w-0 leading-tight">
        <span className="block text-[1.05rem] font-semibold">{shortName(product, lang)}</span>
        <span className="mt-0.5 block text-[0.82rem] text-soft">{product.category[lang]}</span>
      </p>
    </div>
  );
}

/** "About Wasal →" and, where the product is live, "Visit getwasal.com ↗". */
export function ProductLinks({ product, lang, copy, className = "" }: { product: Product; lang: Locale; copy: DayCopy; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.95rem] ${className}`}>
      <Link href={`/${lang}/products/${product.id}`} className="link">
        {copy.readMore.replace("{name}", shortName(product, lang))}
        <Arrow />
      </Link>
      {product.liveUrl && product.liveDomain ? (
        <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="link text-soft hover:text-fg">
          <span>
            {copy.visit.split("{domain}")[0]}
            <span className="latin-sans" dir="ltr">
              {product.liveDomain}
            </span>
          </span>
          <ArrowOut />
        </a>
      ) : null}
    </div>
  );
}

interface WindowProps {
  product: Product;
  className?: string;
  /** Tailwind aspect class. */
  aspect: string;
  children?: React.ReactNode;
}

/** A framed piece of the film for one product moment. */
export function MomentWindow({ product, className = "", aspect, children }: WindowProps) {
  return (
    <div className={`window grain ${aspect} ${className}`} data-reveal="wipe">
      <div className="window-media">
        <MomentVideo src={momentVideo(product.id)} poster={momentPoster(product.id)} focus={product.focus} />
      </div>
      {children}
    </div>
  );
}

interface SceneProps {
  product: Product;
  lang: Locale;
  copy: DayCopy;
}

/**
 * Wide scene: the hour set very large, then the footage as a cinema-shaped
 * window with the story line inside it.
 */
export function SceneWide({ product, lang, copy }: SceneProps) {
  const titleId = `scene-${product.id}`;
  return (
    <Ground
      id={product.id}
      color={product.ground}
      tone={product.tone}
      time={product.time}
      className="scene py-[clamp(4.5rem,11vh,8.5rem)]"
      aria-labelledby={titleId}
    >
      <div className="shell">
        <div className="grid items-end gap-x-8 gap-y-6 lg:grid-cols-12">
          <p className="time scene-time lg:col-span-8" data-reveal="" aria-hidden="true">
            {product.time}
          </p>
          <div className="lg:col-span-4 lg:pb-[1.6vw]" data-reveal="" style={{ "--i": 1 } as React.CSSProperties}>
            <p className="label mb-4 flex items-center gap-2.5 text-soft">
              <span className="sun" aria-hidden="true" />
              {product.moment[lang]}
            </p>
            <ProductLockup product={product} lang={lang} />
          </div>
        </div>

        <MomentWindow product={product} aspect="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2.2/1]" className="mt-6 lg:mt-8">
          <div className="window-scrim absolute inset-0" aria-hidden="true" />
          <h2 id={titleId} className="display-m on-dark absolute inset-x-[5%] bottom-[7%] max-w-[17ch] text-fg sm:inset-x-[4%]">
            <span className="sr-only">{product.time} — </span>
            {product.line[lang]}
          </h2>
        </MomentWindow>

        <div className="mt-8 grid gap-x-8 gap-y-6 lg:mt-10 lg:grid-cols-12">
          <p className="body-l max-w-[40rem] lg:col-span-6" data-reveal="">
            {product.summary[lang]}
          </p>
          <div className="lg:col-span-5 lg:col-start-8 lg:justify-self-end" data-reveal="" style={{ "--i": 1 } as React.CSSProperties}>
            <ProductLinks product={product} lang={lang} copy={copy} />
          </div>
        </div>
      </div>
    </Ground>
  );
}

interface SplitProps extends SceneProps {
  /** Which side the footage sits on. */
  media: "start" | "end";
  /** Size and shape of the footage window. */
  shape: "tall" | "landscape" | "small";
}

const SHAPES = {
  tall: { aspect: "aspect-[4/5]", cols: "lg:col-span-5" },
  landscape: { aspect: "aspect-[4/5] sm:aspect-[3/2]", cols: "lg:col-span-7" },
  small: { aspect: "aspect-[4/5] lg:aspect-[3/4]", cols: "lg:col-span-4" },
} as const;

/** Split scene: footage on one side, the hour and the story on the other. */
export function SceneSplit({ product, lang, copy, media, shape }: SplitProps) {
  const titleId = `scene-${product.id}`;
  const s = SHAPES[shape];
  const textCols = shape === "landscape" ? "lg:col-span-4" : shape === "small" ? "lg:col-span-6" : "lg:col-span-5";
  const textStart =
    media === "end" ? "lg:col-start-1" : shape === "landscape" ? "lg:col-start-9" : shape === "small" ? "lg:col-start-6" : "lg:col-start-7";
  const mediaStart = media === "start" ? "lg:col-start-1" : shape === "landscape" ? "lg:col-start-6" : shape === "small" ? "lg:col-start-9" : "lg:col-start-8";

  return (
    <Ground
      id={product.id}
      color={product.ground}
      tone={product.tone}
      time={product.time}
      className="scene py-[clamp(4.5rem,11vh,8.5rem)]"
      aria-labelledby={titleId}
    >
      <div className="shell grid items-center gap-x-8 gap-y-8 lg:grid-flow-dense lg:grid-cols-12">
        <MomentWindow product={product} aspect={s.aspect} className={`${s.cols} ${mediaStart}`} />

        <div className={`${textCols} ${textStart} lg:row-start-1`}>
          <p className="time scene-time scene-time-split" data-reveal="" aria-hidden="true">
            {product.time}
          </p>
          <p className="label mt-6 flex items-center gap-2.5 text-soft" data-reveal="">
            <span className="sun" aria-hidden="true" />
            {product.moment[lang]}
          </p>
          <h2 id={titleId} className="display-m mt-4 max-w-[15ch]" data-reveal="" style={{ "--i": 1 } as React.CSSProperties}>
            <span className="sr-only">{product.time} — </span>
            {product.line[lang]}
          </h2>
          <p className="mt-6 max-w-[34rem] text-[1.02rem] text-soft" data-reveal="" style={{ "--i": 2 } as React.CSSProperties}>
            {product.summary[lang]}
          </p>
          <div className="mt-8 border-t border-line pt-6" data-reveal="" style={{ "--i": 3 } as React.CSSProperties}>
            <ProductLockup product={product} lang={lang} />
            <ProductLinks product={product} lang={lang} copy={copy} className="mt-6" />
          </div>
        </div>
      </div>
    </Ground>
  );
}
