import type { Metadata } from "next";
import WorldPage from "../../components/world-page";

export const metadata: Metadata = {
  title: "The World of Men — DanDee Clothing",
  description:
    "Explore the masculine expression of DanDee. Sculptural layers, considered proportions, and quiet confidence.",
};

export default function Men() {
  return <WorldPage world="men" />;
}
