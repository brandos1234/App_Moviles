import React from "react"

export default function Noticias() {
  const news = [
    {
      title: "Convocatoria de becas 2025",
      description: "Ya están abiertas las inscripciones para el programa de becas UNAULA.",
      link: "#",
    },
    {
      title: "Semana de la cultura",
      description: "Disfruta de actividades artísticas, conciertos y exposiciones.",
      link: "#",
    },
    {
      title: "Inscripciones abiertas",
      description: "Consulta los programas de pregrado y posgrado disponibles.",
      link: "#",
    },
  ]

  return (
    <section className="w-full max-w-6xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">📰 Noticias</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {news.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            className="block bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">{item.description}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
