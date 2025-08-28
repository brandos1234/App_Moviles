import React from "react"
import Carrusel from "@/componentes/Carrusel"
import Noticias from "@/componentes/Noticias"
import SobreUniversidad from "@/componentes/SobreUniversidad"
import ThemeToggle from "./componentes/ThemeToggle"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center text-gray-900 dark:text-gray-100">
      <header className="bg-red-700 dark:bg-red-900 text-white w-full py-4 shadow-md flex justify-between items-center px-6">
        <div className="flex items-center gap-3">
          <h1 className="text-center text-2xl font-bold">Portal Estudiantes UNAULA</h1>
       </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 w-full px-6">
        <Carrusel />
        <Noticias />
        <SobreUniversidad />
      </main>

      <footer className="bg-gray-800 dark:bg-black text-white w-full py-4 text-center">
        <p>© 2025 Universidad Autónoma Latinoamericana - UNAULA</p>
      </footer>
    </div>
  )
}
