import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const alreadyExists = state.items.some(
            (item) => item.id === product.id,
          );

          if (alreadyExists) {
            return state;
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                rating: product.rating,
                category: product.category,
                discountPercentage: product.discountPercentage,
              },
            ],
          };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== id,
          ),
        })),

      toggleItem: (product) =>
        set((state) => {
          const alreadyExists = state.items.some(
            (item) => item.id === product.id,
          );

          if (alreadyExists) {
            return {
              items: state.items.filter(
                (item) => item.id !== product.id,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                rating: product.rating,
                category: product.category,
                discountPercentage: product.discountPercentage,
              },
            ],
          };
        }),

      clearWishlist: () =>
        set({
          items: [],
        }),
    }),
    {
      name: "shopease-wishlist",
    },
  ),
);