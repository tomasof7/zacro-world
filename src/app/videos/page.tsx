import Link from "next/link";
import CRTFrame from "@/components/CRTFrame";
import ScreenNav from "@/components/ScreenNav";
import Starfield from "@/components/Starfield";
import { videoItems } from "@/data/siteContent";

// Ruta "/videos" — pantalla de espacio (referencia capturas 3–4).
// Campo estelar negro + lista centrada "Vol. 1 / Vol. 2 / Vol. 3" en pixel.

export default function VideosPage() {
  return (
    <CRTFrame screenTone="dark">
      <ScreenNav tone="dark" />
      <Starfield />

      <div className="relative z-10 flex min-h-full flex-col items-center justify-center gap-8 px-6 py-16 sm:gap-12">
        {videoItems.map((v) => (
          <Link
            key={v.id}
            href="#"
            className="group font-pixel text-lg uppercase text-bone transition-colors hover:text-menuOrange sm:text-2xl"
          >
            <span className="opacity-0 transition-opacity group-hover:opacity-100">
              ›{" "}
            </span>
            {v.vol}
          </Link>
        ))}
      </div>
    </CRTFrame>
  );
}
