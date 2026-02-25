import { NavLink } from "react-router-dom"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/80 backdrop-blur-md shadow-sm">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Navegação principal"
      >
        <h1 className="bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
          FarmaSystem
        </h1>

        <ul className="flex items-center gap-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `
                rounded-full px-4 py-2 text-sm font-medium transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2
                ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 shadow-sm"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }
              `
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/categorias"
              className={({ isActive }) =>
                `
                rounded-full px-4 py-2 text-sm font-medium transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2
                ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 shadow-sm"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }
              `
              }
            >
              Categorias
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/novacategoria"
              className={({ isActive }) =>
                `
                rounded-full px-4 py-2 text-sm font-medium transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2
                ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 shadow-sm"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }
              `
              }
            >
              Nova Categoria
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}