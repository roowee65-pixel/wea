import { useFavoritesStore } from '../store/favoritesStore'

export default function FavoritesList({ onSelect }) {
  const favorites = useFavoritesStore((s) => s.favorites)
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite)

  return (
    <section className="mt-10">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
        Saved cities
      </h3>

      {favorites.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">
          Nothing saved yet. radwa waleed project
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {favorites.map((city) => (
            <li
              key={`${city.name}-${city.country}`}
              className="flex items-center rounded-full bg-white/70 dark:bg-white/10 backdrop-blur shadow-sm overflow-hidden"
            >
              <button
                onClick={() => onSelect(city.name)}
                className="pl-4 pr-2 py-2 text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
              >
                {city.name}
                <span className="ml-1 text-xs text-slate-400">{city.country}</span>
              </button>
              <button
                onClick={() => removeFavorite(city.name, city.country)}
                aria-label={`Remove ${city.name}`}
                className="px-3 py-2 text-slate-400 hover:bg-rose-500 hover:text-white transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}