"use client";

import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

/** Where the screenshot sits for a tab, in design pixels of the 900px-wide screen. */
type View = { x: number; y: number; w: number };
export type ShowcaseTab = { title: string; body: string; view: View };

const TAB_MS = 5000;

/**
 * A product card: title, a dashboard screenshot in a device frame and three
 * tabs. The tabs advance on their own every five seconds while the card is on
 * screen (the bar under the active tab shows the time); each tab pans and
 * zooms the screenshot to the part it describes.
 */
export function Showcase({
  title,
  sub,
  shot,
  alt,
  tabs,
  tone,
}: {
  title: string;
  sub: string;
  shot: StaticImageData;
  alt: string;
  tabs: ShowcaseTab[];
  tone: "graphite" | "indigo" | "slate";
}) {
  const [active, setActive] = useState(0);
  // Auto-advance eases in and out over 0.7s, a click eases out over 0.5s.
  const [via, setVia] = useState<"auto" | "click">("auto");
  // Bumped on every switch, so the progress bar restarts even on the same tab.
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // With reduced motion the tabs stay put until picked.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const view = tabs[active].view;
  const s = view.w / 900;
  const h = (900 * shot.height) / shot.width;
  const shotStyle = {
    transform: `translate(${(view.x / 900) * 100}%, ${(view.y / h) * 100}%) scale(${s})`,
  } as CSSProperties;

  return (
    <div ref={ref} className="lp-show" data-tone={tone}>
      <div className="lp-show-top">
        <h3 className="lp-show-title">{title}</h3>
        <p className="lp-show-sub">{sub}</p>
        <div className="lp-device">
          <div className="lp-screen">
            <div className="lp-shot" data-via={via} style={shotStyle}>
              <Image src={shot} alt={alt} sizes="(min-width: 1100px) 900px, 85vw" quality={90} />
            </div>
          </div>
        </div>
      </div>
      <div className="lp-tabs" role="tablist" aria-label={title}>
        {tabs.map((t, i) => (
          <button
            key={t.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className="lp-tab"
            onClick={() => {
              setVia("click");
              setActive(i);
              setRun((r) => r + 1);
            }}
          >
            <span className="lp-tab-title">{t.title}</span>
            <span className="lp-tab-body">{t.body}</span>
            <span className="lp-tab-bar">
              {i === active && (
                <span
                  key={run}
                  className="lp-tab-fill"
                  style={{ animationDuration: `${TAB_MS}ms`, animationPlayState: visible ? "running" : "paused" }}
                  onAnimationEnd={() => {
                    setVia("auto");
                    setActive((a) => (a + 1) % tabs.length);
                    setRun((r) => r + 1);
                  }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
