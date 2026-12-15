import { shopContent, whatsappNumber } from "@/data/siteContent";

// WhatsApp deep links with the message already written. Every link carries a
// "Ref" line so each chat shows where the person came from: share the site as
// zacro.world/?via=reel-caballo and the order arrives tagged "REEL-CABALLO".

const VIA_KEY = "zacro-via";
const VIA_PATTERN = /^[a-z0-9-]{1,24}$/i;

/** Reads ?via= from the URL and keeps it for the rest of the visit. */
export function captureVia(): void {
  try {
    const via = new URLSearchParams(window.location.search).get("via");
    if (via && VIA_PATTERN.test(via)) sessionStorage.setItem(VIA_KEY, via);
  } catch {
    // Storage blocked: the order still works, only the tag is lost.
  }
}

export function readVia(): string {
  try {
    const via = sessionStorage.getItem(VIA_KEY);
    return via && VIA_PATTERN.test(via) ? via.toUpperCase() : "WEB";
  } catch {
    return "WEB";
  }
}

function link(lines: string[], via: string): string {
  const text = [...lines, "", `Ref: ${via}`].join("\n");
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function orderLink(size: number, via: string): string {
  const { name, price } = shopContent.product;
  return link(
    [
      "Hola ZACRO, llamo por la televenta.",
      "",
      `Quiero: *${name}*`,
      `Talla: *${size}*`,
      `Precio: ${price}`,
      "",
      "¿Me confirman disponibilidad y envío? Estoy en:",
    ],
    via,
  );
}

export function questionLink(via: string): string {
  return link([`Hola ZACRO, tengo una pregunta sobre las ${shopContent.product.name}:`], via);
}

export function waitlistLink(via: string): string {
  return link(["Hola ZACRO, quiero entrar a la lista de las negras.", "Mi talla es:"], via);
}
