import type { ReactNode } from "react";
import CRTFrame from "./CRTFrame";
import ScreenNav from "./ScreenNav";
import { footerContent } from "@/data/siteContent";

// Shell de las secciones internas: todo vive DENTRO del televisor (CRTFrame).
// La pantalla lleva una navegación mínima superpuesta (ScreenNav: Tierra =
// volver a home + botón menú) y un footer centrado tipo la referencia.
// La portada "/" NO usa este layout (dibuja su propia pantalla).

interface LayoutProps {
  children: ReactNode;
  /** Fondo de la pantalla: negro (espacio) o claro (menú/panel). */
  screenTone?: "dark" | "light";
  /** Oculta el footer (para pantallas que ocupan todo, ej. artista). */
  hideFooter?: boolean;
  /** Contenido a pantalla completa sin padding (ej. media de fondo). */
  bleed?: boolean;
  /** Capa de fondo fija dentro del hueco de pantalla (ej. video de fondo). */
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
