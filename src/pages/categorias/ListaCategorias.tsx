import { useEffect, useState } from "react"
import { buscar } from "../../service/service"
import { CardCategoria } from "./CardCategorias"

interface Categoria {
  id: number
  nome: string
  descricao: string
}

export function ListaCategorias() {

  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregarCategorias() {
      try {
        await buscar("/categorias", setCategorias)
      } catch (error) {
        console.error("Erro ao buscar categorias:", error)
      } finally {
        setLoading(false)
      }
    }

    carregarCategorias()
  }, [])

  if (loading) {
    return <p className="text-gray-500">Carregando categorias...</p>
  }

  return (
    
  <section>
    <h2 className="text-2xl font-semibold text-gray-800">
      Lista de Categorias
    </h2>

    {categorias.length === 0 ? (
      <p className="mt-2 text-gray-600">
        Nenhuma categoria cadastrada.
      </p>
    ) : (
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categorias.map((categoria) => (
          <CardCategoria
            key={categoria.id}
            categoria={categoria}
          />
        ))}
      </div>
    )}
  </section>
)
  
}