import CRTFrame from "@/components/CRTFrame";
import ScreenNav from "@/components/ScreenNav";
import Starfield from "@/components/Starfield";
import { aboutContent } from "@/data/siteContent";

// Ruta "/about" — pantalla de espacio tipo terminal, limpia: sólo el texto de
// marca centrado sobre las estrellas, sin sub-navegación ni enlaces.

export default function AboutPage() {
  const lastIndex = aboutContent.paragraphs.length - 1;

  return (
    <CRTFrame screenTone="dark">
      <ScreenNav tone="dark" />
      <Starfield />

      <div className="relative z-10 flex min-h-full flex-col items-center justify-center px-6 py-16 text-center">
        <div className="max-w-xl space-y-6">
          {aboutContent.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === lastIndex
                  ? "font-pixel text-sm uppercase leading-loose text-bone sm:text-base"
                  : "font-term text-lg leading-relaxed text-bone/90 sm:text-xl"
              }
            >
              {paragraph.split("\n").map((line, j) => (
                <span key={j}>
                  {j > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </CRTFrame>
  );
}
