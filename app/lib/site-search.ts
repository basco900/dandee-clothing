export type SearchDestination = {
  title: string;
  description: string;
  keywords: string;
  href: string;
};

export const searchPages: SearchDestination[] = [
  { title: "The world of men", description: "The masculine expression", keywords: "men menswear man tailoring", href: "/home/men" },
  { title: "The world of women", description: "The feminine expression", keywords: "women womenswear woman tailoring", href: "/home/women" },
  { title: "The campaign", description: "Quiet confidence. Lasting presence.", keywords: "campaign nocturne fashion", href: "/home#campaign" },
  { title: "The DanDee edit", description: "The art of being you", keywords: "editorial edit brand story new arrivals", href: "/home#edit" },
];

function words(value: string) {
  return value.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

export function searchDestinations(query: string) {
  const terms = words(query);
  if (!terms.length) return searchPages;
  return searchPages.filter(item => {
    const searchable = words(`${item.title} ${item.description} ${item.keywords}`);
    return terms.every(term => searchable.some(word => word.startsWith(term)));
  });
}
