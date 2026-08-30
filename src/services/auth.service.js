import { apiClient } from "@/apiConfig/apiClient";

export const authService = {
  login: async (credentials) => {
    const response = await apiClient.post(
      "/auth/login",
      credentials,
    );

    return response.data;
  },
};