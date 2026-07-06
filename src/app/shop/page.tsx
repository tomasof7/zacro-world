import { redirect } from "next/navigation";
import { shopUrl } from "@/data/siteContent";

// Ruta "/shop" — redirección automática a la tienda Shopify externa.
// `redirect()` a una URL absoluta externa emite un 307 server-side, así el
// usuario nunca ve esta página.
export default function ShopPage() {
  redirect(shopUrl);
}
