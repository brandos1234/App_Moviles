import React from "react"

export default function SobreUniversidad() {
  return (
    <section className="bg-red-700 dark:bg-red-900 text-white py-12 px-6 mt-10">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6">🏫 Sobre la Universidad</h2>
        <p className="mb-8 text-gray-100 dark:text-gray-300">
          La Universidad Autónoma Latinoamericana cuenta con una amplia
          trayectoria formando profesionales íntegros y comprometidos con la
          sociedad.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-5xl font-bold">59</p>
            <p className="text-lg text-gray-100 dark:text-gray-300">Años de historia</p>
          </div>
          <div>
            <p className="text-5xl font-bold">7</p>
            <p className="text-lg text-gray-100 dark:text-gray-300">Facultades</p>
          </div>
          <div>
            <p className="text-5xl font-bold">5k+</p>
            <p className="text-lg text-gray-100 dark:text-gray-300">Estudiantes</p>
          </div>
        </div>
      </div>
    </section>
  )
}
