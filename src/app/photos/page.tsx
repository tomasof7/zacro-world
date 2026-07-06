import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import PhotoGrid from "@/components/PhotoGrid";
import { photoItems, photosBackgroundVideo } from "@/data/siteContent";

// Route "/photos" — editorial gallery inside the CRT, with a looping
// background video (behind the grid) darkened so the photos and text stay
// readable on top.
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
