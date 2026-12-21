import { queryOptions } from "@tanstack/react-query";
import { adminGetProduct, adminListProducts } from "./product-admin.functions";

export const adminProductsQuery = () => queryOptions({ queryKey: ["admin", "products"], queryFn: () => adminListProducts() });
export const adminProductQuery = (id: string) =>
  queryOptions({ queryKey: ["admin", "product", id], queryFn: () => adminGetProduct({ data: { id } }) });
