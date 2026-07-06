import type { ReactNode } from "react";

// Cabecera de sección tipo pantalla: título en fuente pixel centrado, con una
// línea de metadatos en fuente term debajo.

interface SectionHeaderProps {
  title: string;
  meta?: ReactNode;
}

export default function SectionHeader({ title, meta }: SectionHeaderProps) {
  return (
    <header className="mb-8 text-center">
      <h1 className="font-pixel text-base uppercase text-bone sm:text-2xl">
        {title}
      </h1>
      {meta && (
        <p className="mt-3 font-term text-base uppercase tracking-[0.15em] text-dust">
          {meta}
        </p>
      )}
    </header>
  );
}
