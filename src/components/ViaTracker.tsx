"use client";

import { useEffect } from "react";
import { captureVia } from "@/lib/whatsapp";

// Invisible. Remembers the ?via= tag of the link that brought the visitor, so
// it survives the trip from "/" to "/shop" (see lib/whatsapp.ts).
export default function ViaTracker() {
  useEffect(captureVia, []);
  return null;
}
