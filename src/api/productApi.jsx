import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services/product.service";

export const useProductsQuery = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: productService.list,
  }); 
};
export const useProductQuery = (id) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productService.getById(id),
    enabled: !!id,
  });
};