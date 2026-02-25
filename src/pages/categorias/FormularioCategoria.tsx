import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { cadastrar, atualizar, buscar } from "../../service/service"
import { toast } from "react-toastify"

interface Categoria {
  id?: number
  nome: string
  descricao: string
}

export function FormularioCategoria() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [categoria, setCategoria] = useState<Categoria>({
    nome: "",
    descricao: ""
  })

  const [loading, setLoading] = useState(false)

  function atualizarEstado(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    })
  }

  // 🔎 Se existir id → buscar categoria
  useEffect(() => {
    if (id !== undefined) {
      buscar(`/categorias/${id}`, setCategoria)
    }
  }, [id])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    try {
      if (id !== undefined) {
        await atualizar("/categorias", categoria, () => {})
        toast.success("Categoria atualizada com sucesso!")
      } else {
        await cadastrar("/categorias", categoria, () => {})
        toast.success("Categoria cadastrada com sucesso!")
      }

      navigate("/categorias")

    } catch (error) {
      console.error("Erro ao salvar categoria:", error)
      toast.error("Erro ao salvar categoria.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="max-w-lg space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">
        {id ? "Editar Categoria" : "Nova Categoria"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="flex flex-col">
          <label htmlFor="nome" className="text-sm font-medium">
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={categoria.nome}
            onChange={atualizarEstado}
            required
            className="mt-1 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="descricao" className="text-sm font-medium">
            Descrição
          </label>
          <textarea
            id="descricao"
            name="descricao"
            value={categoria.descricao}
            onChange={atualizarEstado}
            required
            rows={3}
            className="mt-1 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? "Salvando..." : id ? "Atualizar" : "Salvar"}
        </button>
      </form>
    </section>
  )
}