export const FEATURED_BRANDS = [
  { id: "Deye", label: "Deye" },
  { id: "JA Solar", label: "JA Solar" },
  { id: "Huawei", label: "Huawei" },
  { id: "Swatten", label: "Swatten" },
  { id: "Jinko Solar", label: "Jinko" },
] as const;

export type FeaturedBrand = (typeof FEATURED_BRANDS)[number]["id"];
