import { Link } from "react-router-dom"

export function Home() {
  return (
    <section className="relative space-y-12 rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-emerald-100/40 p-10 shadow-inner">

      <header className="space-y-4">
        <h2 className="bg-gradient-to-r from-emerald-800 via-emerald-600 to-emerald-500 bg-clip-text text-5xl font-extrabold leading-tight tracking-tight text-transparent">
          Sistema de Gestão Farmacêutica
        </h2>

        <p className="max-w-2xl text-lg text-gray-700 leading-relaxed">
          Gerencie categorias e produtos de forma organizada, moderna e eficiente.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-2">

        <Link
          to="/categorias"
          className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/80 p-10 backdrop-blur-sm shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-emerald-400"
        >
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-emerald-100/40 to-transparent" />

          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-gray-800 transition-colors duration-300 group-hover:text-emerald-700">
              Ver Categorias
            </h3>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Consulte todas as categorias cadastradas no sistema e mantenha seu controle organizado.
            </p>
          </div>
        </Link>

        <Link
          to="/novacategoria"
          className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/80 p-10 backdrop-blur-sm shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-emerald-400"
        >
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-emerald-100/40 to-transparent" />

          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-gray-800 transition-colors duration-300 group-hover:text-emerald-700">
              Nova Categoria
            </h3>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Cadastre novas categorias para estruturar seus produtos com eficiência.
            </p>
          </div>
        </Link>

      </div>

    </section>
  )
}