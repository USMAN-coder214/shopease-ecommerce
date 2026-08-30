import { apiClient } from "@/apiConfig/apiClient";

export const productService = {
  list: async () => {
    const response = await apiClient.get("/products?limit=30");
    return response.data;
  },
  getById: async (id) => {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  },
};
