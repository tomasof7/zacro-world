import { redirect } from "next/navigation";
import { shopUrl } from "@/data/siteContent";

// Route "/shop" — automatic redirect to the external Shopify store.
// `redirect()` to an absolute external URL issues a server-side 307, so the
// user never sees this page.
export default function ShopPage() {
  redirect(shopUrl);
}
