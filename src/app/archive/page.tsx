import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import ArchiveGrid from "@/components/ArchiveGrid";
import { archiveItems } from "@/data/siteContent";

// Ruta "/archive" — archivo creativo dentro del CRT. Grilla de piezas.
export default function ArchivePage() {
  return (
    <Layout>
      <SectionHeader
        title="Archivo"
        meta={`${archiveItems.length} piezas · canal 04`}
      />
      <ArchiveGrid items={archiveItems} />
    </Layout>
  );
}
