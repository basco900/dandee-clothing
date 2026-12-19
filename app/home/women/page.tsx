import type { Metadata } from "next";
import WorldPage from "../../components/world-page";

export const metadata: Metadata = {
  title: "The World of Women — DanDee Clothing",
  description:
    "Explore the feminine expression of DanDee. Confident silhouettes, considered proportions, and individual character.",
};

export default function Women() {
  return <WorldPage world="women" />;
}
