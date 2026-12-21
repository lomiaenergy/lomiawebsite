import { z } from "zod";
import { CATEGORIES } from "./categories";
import { slugify } from "./news";

export { slugify };

const categoryIds = CATEGORIES.map((c) => c.id) as [string, ...string[]];

export const PLACEHOLDER_PREFIX = "/images/products/";

/** True while a product still shows one of the generic built-in pictures. */
export function hasPlaceholderImage(url: string) {
  return url.startsWith(PLACEHOLDER_PREFIX) || url === "";
}

export const productInputSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(3, "Add a product name").max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "The web address needs at least 3 characters")
    .max(160)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use only letters, numbers and single hyphens in the web address"),
  brand: z.string().trim().min(1, "Add the brand").max(80),
  category: z.enum(categoryIds),
  short_description: z.string().trim().max(600),
  specs: z.record(z.string().trim().min(1).max(80), z.string().trim().max(400)),
  image_url: z
    .string()
    .trim()
    .max(600)
    .refine((v) => v.startsWith("https://") || v.startsWith("/images/"), "Upload an image or use a secure (https) link"),
  featured: z.boolean(),
  is_active: z.boolean(),
  sort_order: z.number().int().min(-100000).max(100000),
  price_on_request: z.boolean(),
  price_kes: z.number().int().min(0).max(100_000_000),
  cost: z.number().min(0).max(1_000_000_000).nullable(),
  currency: z.enum(["USD", "EUR", "KES"]),
});

export type ProductInput = z.input<typeof productInputSchema>;

export interface AdminProductRow {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  image_url: string;
  price_kes: number;
  price_on_request: boolean;
  featured: boolean;
  is_active: boolean;
  has_cost: boolean;
}

export interface AdminProduct extends Omit<AdminProductRow, "has_cost"> {
  short_description: string;
  specs: Record<string, string>;
  sort_order: number;
  cost: number | null;
  currency: "USD" | "EUR" | "KES";
}
