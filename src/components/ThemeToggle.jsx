import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="h-11 w-11 grid place-items-center rounded-full bg-white/70 dark:bg-white/10 backdrop-blur shadow-md text-xl hover:scale-105 active:scale-95 transition"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  )
}