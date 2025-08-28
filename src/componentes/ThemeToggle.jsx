import React, { useEffect, useState } from "react"

export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [dark])

  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded-lg border dark:bg-gray-800 dark:text-white hover:scale-105 transition"
    >
      {dark ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
    </button>
  )
}
