import { getWeatherEmoji } from '../utils/weather'
import { useFavoritesStore } from '../store/favoritesStore'

export default function WeatherCard({ weather }) {
  const favorites = useFavoritesStore((s) => s.favorites)
  const addFavorite = useFavoritesStore((s) => s.addFavorite)

  const saved = favorites.some(
    (c) => c.name === weather.name && c.country === weather.country
  )

  return (
    <section className="mt-8 p-7 rounded-3xl bg-white/60 dark:bg-white/10 backdrop-blur-md shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
            {weather.name}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">{weather.country}</p>
        </div>
        <button
          onClick={() =>
            addFavorite({ name: weather.name, country: weather.country })
          }
          disabled={saved}
          title={saved ? 'Already in favorites' : 'Add to favorites'}
          className="text-3xl transition active:scale-90 disabled:cursor-default"
        >
          {saved ? '⭐' : '☆'}
        </button>
      </div>

      <div className="flex items-center justify-between my-6">
        <p className="text-7xl font-light text-slate-800 dark:text-white">
          {Math.round(weather.temperature_2m)}°C
        </p>
        <span className="text-8xl drop-shadow">
          {getWeatherEmoji(weather.weather_code)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-sky-100/80 dark:bg-sky-400/10 p-4">
          <p className="text-xs uppercase tracking-wide text-sky-700 dark:text-sky-300">
            Humidity
          </p>
          <p className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
            {weather.relative_humidity_2m}%
          </p>
        </div>
        <div className="rounded-2xl bg-rose-100/80 dark:bg-rose-400/10 p-4">
          <p className="text-xs uppercase tracking-wide text-rose-700 dark:text-rose-300">
            Wind
          </p>
          <p className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
            {weather.wind_speed_10m} km/h
          </p>
        </div>
      </div>
    </section>
  )
}