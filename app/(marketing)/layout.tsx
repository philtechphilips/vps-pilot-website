import { Manrope } from "next/font/google";
import { LandingNav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/sections";
import { MotionRoot } from "@/components/motion-root";
import "@/components/landing/landing.css";

// Display face for the landing page's headings (the design's Manrope).
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

// Without JS nothing would ever be revealed, so show every final state.
const NO_JS = [
  ".lp-r,.lp-card,.lp-statement-sub,.lp-cmd-hint,.lp-cmd-cursor{opacity:1!important;translate:none!important}",
  ".lp-ch-keep{color:#fff!important}",
  ".lp-cmd-ch{color:var(--c)!important}",
  ".lp-code .lp-code-text>*{opacity:1!important}",
  ".lp-reel>span{translate:0 calc(var(--n)*-100px)!important}",
].join("");

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className={`lp ${manrope.variable} flex min-h-dvh flex-col`}>
      <noscript>
        <style>{NO_JS}</style>
      </noscript>
      <MotionRoot />
      <LandingNav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
