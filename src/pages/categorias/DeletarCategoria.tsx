import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { buscar, deletar } from "../../service/service"
import { toast } from "react-toastify"

interface Categoria {
  id: number
  nome: string
  descricao: string
}

export function DeletarCategoria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categoria, setCategoria] = useState<Categoria | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function buscarCategoria() {
      try {
        if (id) {
          await buscar(`/categorias/${id}`, setCategoria)
        }
      } catch (error) {
        toast.error("Erro ao buscar categoria.")
        navigate("/categorias")
      } finally {
        setLoading(false)
      }
    }

    buscarCategoria()
  }, [id, navigate])

  async function confirmarDelete() {
    try {
      await deletar(`/categorias/${id}`)
      toast.success("Categoria deletada com sucesso!")
      navigate("/categorias")
    } catch (error) {
      toast.error("Erro ao deletar categoria.")
    }
  }

  if (loading) {
    return <p className="text-gray-500">Carregando...</p>
  }

  if (!categoria) {
    return <p className="text-gray-500">Categoria não encontrada.</p>
  }

  return (
    <section className="max-w-md space-y-6">
      <h2 className="text-2xl font-semibold text-red-600">
        Confirmar Exclusão
      </h2>

      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <p className="font-medium text-gray-800">
          {categoria.nome}
        </p>
        <p className="text-sm text-gray-600">
          {categoria.descricao}
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={confirmarDelete}
          className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Confirmar
        </button>

        <button
          onClick={() => navigate("/categorias")}
          className="rounded-md bg-gray-200 px-4 py-2 text-gray-800 hover:bg-gray-300"
        >
          Cancelar
        </button>
      </div>
    </section>
  )
}