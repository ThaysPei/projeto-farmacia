import { Link } from "react-router-dom"
import { Pill } from "lucide-react"

interface Categoria {
  id?: number
  nome: string
  descricao: string
}

interface CardCategoriaProps {
  categoria: Categoria
}

export function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-md transition hover:shadow-lg">
      
  <h3 className="flex items-center gap-3 text-lg font-semibold text-gray-800">
  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
    <Pill
      size={16}
      className="text-emerald-600"
      aria-hidden="true"
    />
  </span>
  {categoria.nome}
</h3>

      <p className="mt-2 text-sm text-gray-600">
        {categoria.descricao}
      </p>

      <div className="mt-4 flex gap-4">

        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="rounded-md bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-200"
        >
          Editar
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="rounded-md bg-red-100 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-200"
        >
          Deletar
        </Link>

      </div>

    </div>
  )
}