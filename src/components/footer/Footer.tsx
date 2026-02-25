export function Footer() {
  return (
    <footer className="mt-12 border-t bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-gray-600 md:flex-row">
        
        <p>
          © {new Date().getFullYear()} FarmaSystem. Todos os direitos reservados.
        </p>

        <p className="text-gray-500">
          Sistema de Gestão Farmacêutica
        </p>

      </div>
    </footer>
  )
}