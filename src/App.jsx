import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import Livros from './pages/Livros'
import Alugueis from './pages/Alugueis'
import Reservas from './pages/Reservas'
import Vendas from './pages/Vendas'
import Caixa from './pages/Caixa'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="livros" element={<Livros />} />
          <Route path="alugueis" element={<Alugueis />} />
          <Route path="reservas" element={<Reservas />} />
          <Route path="vendas" element={<Vendas />} />
          <Route path="caixa" element={<Caixa />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}