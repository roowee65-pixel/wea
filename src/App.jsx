import { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import FavoritesList from './components/FavoritesList'
import ThemeToggle from './components/ThemeToggle'
import { fetchWeatherByCity } from './utils/weather'

export default function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const getWeather = async (city) => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchWeatherByCity(city)
      setWeather(data)
    } catch (err) {
      setWeather(null)
      setError(
        err.message === 'City not found'
          ? `Couldn't find "${city}". Check the spelling and try again.`
          : 'Network problem. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getWeather('Cairo')
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-200 via-indigo-100 to-rose-100 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-900 transition-colors duration-500">
      <div className="max-w-lg mx-auto px-5 py-10">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
            Skycast
          </h1>
          <ThemeToggle />
        </header>

        <SearchBar onSearch={getWeather} />

        {loading && (
          <div className="mt-10 flex justify-center">
            <div className="h-10 w-10 rounded-full border-4 border-slate-300 border-t-indigo-500 animate-spin" />
            <span className="sr-only">Loading...</span>
          </div>
        )}

        {error && (
          <p className="mt-8 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 px-4 py-3 text-center">
            {error}
          </p>
        )}

        {!loading && weather && <WeatherCard weather={weather} />}

        <FavoritesList onSelect={getWeather} />
      </div>
    </div>
  )
}