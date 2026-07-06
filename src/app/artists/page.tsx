import CRTFrame from "@/components/CRTFrame";
import ScreenNav from "@/components/ScreenNav";
import ArtistCard from "@/components/ArtistCard";
import { artistItems, artistsBackgroundVideo } from "@/data/siteContent";

// Ruta "/artists" — pantalla con las polaroids de cada artista, como si
// estuvieran dejadas sobre una mesa (leve inclinación alterna), con un video
// en loop de fondo (oscurecido para que las polaroids se lean bien encima).

const TILTS: Array<"left" | "right"> = ["left", "right", "right", "left"];

export default function ArtistsPage() {
  return (
    <CRTFrame
      screenTone="dark"
      background={
        <div className="relative h-full w-full">
          <video
            className="h-full w-full object-cover"
            src={artistsBackgroundVideo.src}
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-void/70" />
        </div>
      }
    >
      <ScreenNav tone="dark" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-16 sm:px-8">
        <h1 className="mb-10 text-center font-pixel text-base uppercase text-bone sm:text-xl">
          Artistas
        </h1>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
          {artistItems.map((artist, i) => (
            <ArtistCard key={artist.id} artist={artist} tilt={TILTS[i % TILTS.length]} />
          ))}
        </div>
      </div>
    </CRTFrame>
  );
}
