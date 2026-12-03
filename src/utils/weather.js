const GEO_URL =
  import.meta.env.VITE_GEO_URL || 'https://geocoding-api.open-meteo.com/v1'
const WEATHER_URL =
  import.meta.env.VITE_WEATHER_URL || 'https://api.open-meteo.com/v1'

export async function fetchWeatherByCity(cityName) {
  // الطلب الأول: الإحداثيات
  const geoRes = await fetch(
    `${GEO_URL}/search?name=${encodeURIComponent(cityName)}&count=1`
  )
  const geoData = await geoRes.json()

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('City not found')
  }

  const { name, country, latitude, longitude } = geoData.results[0]

  // الطلب التاني: الطقس بنتيجة الأول
  const weatherRes = await fetch(
    `${WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  )
  const weatherData = await weatherRes.json()

  return {
    name,
    country,
    latitude,
    longitude,
    ...weatherData.current,
  }
}

export function getWeatherEmoji(code) {
  if (code === 0) return '☀️'
  if (code >= 1 && code <= 3) return '⛅'
  if (code === 45 || code === 48) return '🌫️'
  if (code >= 51 && code <= 67) return '🌧️'
  if (code >= 71 && code <= 77) return '❄️'
  if (code >= 80 && code <= 82) return '🌦️'
  if (code >= 95 && code <= 99) return '⛈️'
  return '🌡️'
}