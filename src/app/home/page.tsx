import CRTFrame from "@/components/CRTFrame";
import ScreenNav from "@/components/ScreenNav";
import MenuPanel from "@/components/MenuPanel";
import StaticEffect from "@/components/StaticEffect";
import { homeMenuTiles, footerContent } from "@/data/siteContent";

// Route "/home" — MENU screen. Looping background video, centered light box
// with a title bar + 2x2 icon grid, and a centered footer. The transition
// from "/" (the horse) already covers the screen change, so there is no extra
// power-on effect here.

export default function HomePage() {
  return (
    <CRTFrame screenTone="dark">
      <ScreenNav tone="dark" />

      {/* Background: looping video. */}
      <StaticEffect />

      <div className="relative z-10 flex min-h-full items-center justify-center px-3 py-12 sm:px-6">
        <div className="w-full max-w-lg">
          <MenuPanel tiles={homeMenuTiles} />

          {/* Centered footer (inside the screen). */}
          <footer className="mt-4 text-center font-term text-sm leading-tight tracking-wide text-dust">
            <p>{footerContent.year}</p>
            <p>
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
        </div>
      </div>
    </CRTFrame>
  );
}
