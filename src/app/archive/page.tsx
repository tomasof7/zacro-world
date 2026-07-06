import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import ArchiveGrid from "@/components/ArchiveGrid";
import { archiveItems } from "@/data/siteContent";

// Route "/archive" — creative archive inside the CRT. Grid of pieces.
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
