import CRTFrame from "@/components/CRTFrame";
import ScreenNav from "@/components/ScreenNav";
import MenuPanel from "@/components/MenuPanel";
import StaticEffect from "@/components/StaticEffect";
import { homeMenuTiles, footerContent } from "@/data/siteContent";

// Ruta "/home" — pantalla de MENÚ (referencia física ZACRO: marco plateado +
// caja clara centrada con 4 botones). Video de fondo (loop), caja clara
// centrada con barra de título + rejilla de iconos 2x2, y footer centrado.
// La transición desde "/" (el caballo) ya cubre el cambio de pantalla, así
// que aquí no hay efecto de encendido adicional.

export default function HomePage() {
  return (
    <CRTFrame screenTone="dark">
      <ScreenNav tone="dark" />

      {/* Fondo: video en loop. */}
      <StaticEffect />

      <div className="relative z-10 flex min-h-full items-center justify-center px-3 py-12 sm:px-6">
        <div className="w-full max-w-lg">
          <MenuPanel tiles={homeMenuTiles} />

          {/* Footer centrado (dentro de la pantalla). */}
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
