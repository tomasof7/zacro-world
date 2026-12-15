import type { Metadata } from "next";
import CRTFrame from "@/components/CRTFrame";
import ScreenNav from "@/components/ScreenNav";
import Teleshop from "@/components/Teleshop";
import { brandName, shopContent } from "@/data/siteContent";

// Route "/shop" — teleshopping channel inside the TV. Replaces the old Shopify
// redirect: the order is written here and closed on WhatsApp.

export const metadata: Metadata = {
  title: `${shopContent.product.name} — ${brandName}`,
  description: `${shopContent.product.pitch} ${shopContent.product.price}. Pide tu talla por WhatsApp.`,
};

export default function ShopPage() {
  return (
    <CRTFrame screenTone="dark">
      <ScreenNav tone="dark" />
      <Teleshop />
    </CRTFrame>
  );
}
