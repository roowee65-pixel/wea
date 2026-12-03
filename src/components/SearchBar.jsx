import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    onSearch(query.trim())
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur shadow-md"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a city..."
        className="flex-1 bg-transparent px-4 py-2 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
      />
      <button
        type="submit"
        className="px-6 py-2 rounded-full bg-indigo-500 text-white font-semibold hover:bg-indigo-600 active:scale-95 transition"
      >
        Search
      </button>
    </form>
  )
}