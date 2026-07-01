import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Movie } from "@/types/movie";

interface PurchaseStore {
  currentMovie: Movie | null;
  purchasedMovies: Movie[];
  lastPurchasedMovie: Movie | null;
  startCheckout: (movie: Movie) => void;
  confirmPurchase: (movie: Movie) => void;
  clearCurrentMovie: () => void;
  isPurchased: (movieId: number) => boolean;
}

export const usePurchaseStore = create<PurchaseStore>()(
  persist(
    (set, get) => ({
      currentMovie: null,
      purchasedMovies: [],
      lastPurchasedMovie: null,
      startCheckout: (movie) => {
        set({ currentMovie: movie });
      },
      confirmPurchase: (movie) => {
        const alreadyPurchased = get().purchasedMovies.some(
          (purchasedMovie) => purchasedMovie.id === movie.id
        );

        set((state) => ({
          purchasedMovies: alreadyPurchased
            ? state.purchasedMovies
            : [...state.purchasedMovies, movie],
          currentMovie: null,
          lastPurchasedMovie: movie,
        }));
      },
      clearCurrentMovie: () => {
        set({ currentMovie: null });
      },
      isPurchased: (movieId) => {
        return get().purchasedMovies.some((movie) => movie.id === movieId);
      },
    }),
    {
      name: "cinespoilers-purchases",
      partialize: (state) => ({
        purchasedMovies: state.purchasedMovies,
        lastPurchasedMovie: state.lastPurchasedMovie,
      }),
    }
  )
);
