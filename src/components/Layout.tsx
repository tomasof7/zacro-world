import type { ReactNode } from "react";
import CRTFrame from "./CRTFrame";
import ScreenNav from "./ScreenNav";
import { footerContent } from "@/data/siteContent";

// Shell for inner sections: everything lives inside the TV (CRTFrame). The
// screen carries a minimal overlaid navigation (ScreenNav: Earth = back to
// home + menu button) and a centered footer. The "/" cover does not use this
// layout (it draws its own screen).

interface LayoutProps {
  children: ReactNode;
  /** Screen background: dark (space) or light (menu/panel). */
  screenTone?: "dark" | "light";
  /** Hide the footer (for full-bleed screens, e.g. artists). */
  hideFooter?: boolean;
  /** Full-screen content without padding (e.g. background media). */
  bleed?: boolean;
  /** Fixed background layer inside the screen cutout (e.g. a background video). */
  background?: ReactNode;
}

export default function Layout({
  children,
  screenTone = "dark",
  hideFooter = false,
  bleed = false,
  background,
}: LayoutProps) {
  return (
    <CRTFrame screenTone={screenTone} background={background}>
      <ScreenNav tone={screenTone} />

      <div
        className={
          bleed
            ? "min-h-full"
            : "mx-auto flex min-h-full max-w-5xl flex-col px-4 pb-6 pt-12 sm:px-8 sm:pt-14"
        }
      >
        <div className="flex-1">{children}</div>

        {!hideFooter && !bleed && (
          <footer
            className={`mt-8 pt-4 text-center font-term text-base leading-tight tracking-wide ${
              screenTone === "light" ? "text-void/60" : "text-dust"
            }`}
          >
            <p>{footerContent.year}</p>
            <p className="mt-0.5">
              {footerContent.links.map((l, i) => (
                <span key={l.label}>
                  {i > 0 && <span className="px-1.5 opacity-40">·</span>}
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noopener noreferrer" : undefined}
                    className="hover:text-bone"
                  >
                    {l.label}
                  </a>
                </span>
              ))}
            </p>
          </footer>
        )}
      </div>
    </CRTFrame>
  );
}
