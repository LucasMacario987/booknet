import { Outlet, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/clientes', label: 'Clientes', icon: '👥' },
  { to: '/livros', label: 'Livros', icon: '📚' },
  { to: '/alugueis', label: 'Aluguéis', icon: '📅' },
  { to: '/reservas', label: 'Reservas', icon: '🔖' },
  { to: '/vendas', label: 'Vendas', icon: '🛒' },
  { to: '/caixa', label: 'Caixa', icon: '💰' },
]

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-blue-900 text-white px-6 py-3 flex items-center justify-between">
        <h1 className="text-lg font-medium">📖 Book.Net — Sistema de Livraria</h1>
        <span className="text-sm opacity-75">Admin</span>
      </header>
      <div className="flex flex-1">
        <nav className="bg-blue-800 w-48 flex-shrink-0 py-3">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <main className="flex-1 p-6 bg-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  )
}