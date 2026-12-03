import { create } from 'zustand'

export const useFavoritesStore = create((set) => ({
  favorites: [],

  addFavorite: (city) =>
    set((state) => {
      const exists = state.favorites.some(
        (c) => c.name === city.name && c.country === city.country
      )
      if (exists) return state
      return { favorites: [...state.favorites, city] }
    }),

  removeFavorite: (name, country) =>
    set((state) => ({
      favorites: state.favorites.filter(
        (c) => !(c.name === name && c.country === country)
      ),
    })),
}))