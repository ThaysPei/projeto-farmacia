import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Navbar } from "./components/navbar/Navbar"
import { Footer } from "./components/footer/Footer"
import { Home } from "./pages/home/Home"
import { ListaCategorias } from "./pages/categorias/ListaCategorias"
import { FormularioCategoria } from "./pages/categorias/FormularioCategoria"
import { DeletarCategoria } from "./pages/categorias/DeletarCategoria"


function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">

        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categorias" element={<ListaCategorias />} />
            <Route path="/novacategoria" element={<FormularioCategoria />} />
            <Route path="/editarcategoria/:id" element={<FormularioCategoria />} />
            <Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
          </Routes>
        </main>

        <Footer />

      </div>
        <ToastContainer
           position="top-right"
           autoClose={3000}
           theme="colored"
      />
    </BrowserRouter>
  )
}

export default App
