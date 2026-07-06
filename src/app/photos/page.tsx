import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import PhotoGrid from "@/components/PhotoGrid";
import { photoItems, photosBackgroundVideo } from "@/data/siteContent";

// Ruta "/photos" — galería editorial dentro del CRT, con un video en loop de
// fondo (detrás de la grilla) oscurecido para que las fotos y el texto se
// sigan leyendo bien encima.
export default function PhotosPage() {
  return (
    <Layout
      background={
        <div className="relative h-full w-full">
          <video
            className="h-full w-full object-cover"
            src={photosBackgroundVideo.src}
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-void/70" />
        </div>
      }
    >
      <SectionHeader title="Fragmentos" meta={`${photoItems.length} imágenes`} />
      <PhotoGrid items={photoItems} />
    </Layout>
  );
}
