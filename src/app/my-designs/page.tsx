import type { Metadata } from "next";
import MyDesigns from "@/components/MyDesigns";

export const metadata: Metadata = { title: "My designs" };

export default function Page() {
  return <MyDesigns />;
}
