import type { MenuTile } from "@/data/siteContent";
import { brandName } from "@/data/siteContent";
import MenuTiles from "./MenuTiles";

// Panel de menú: caja clara con barra de título (marca + ícono hamburguesa) y
// la rejilla de iconos 2x2 adentro — es la pieza que se ve tanto en /home
// como en el overlay de menú (ScreenNav) sobre cualquier otra pantalla.

interface MenuPanelProps {
  tiles: MenuTile[];
  onNavigate?: () => void;
  /** Si se pasa, el ícono hamburguesa se vuelve clicable (cierra el overlay). */
  onToggle?: () => void;
}

function Hamburger() {
  return (
    <span className="flex flex-col items-end gap-[3px]" aria-hidden>
      <span className="h-[2px] w-4 bg-void sm:w-5" />
      <span className="h-[2px] w-4 bg-void sm:w-5" />
      <span className="h-[2px] w-4 bg-void sm:w-5" />
    </span>
  );
}

export default function MenuPanel({ tiles, onNavigate, onToggle }: MenuPanelProps) {
  return (
    <div className="scanlines-light relative border border-black/40 bg-panel text-void">
      {/* Barra de título. */}
      <div className="flex items-center justify-between border-b-2 border-black/30 px-4 py-2.5">
        <span className="font-pixel text-xs uppercase text-void sm:text-sm">
          {brandName}
        </span>
        {onToggle ? (
          <button type="button" onClick={onToggle} aria-label="Cerrar menú">
            <Hamburger />
          </button>
        ) : (
          <Hamburger />
        )}
      </div>

      {/* Rejilla de iconos. */}
      <div className="px-2 py-6 sm:px-4 sm:py-8">
        <MenuTiles tiles={tiles} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
