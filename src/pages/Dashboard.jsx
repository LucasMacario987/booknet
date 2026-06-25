const stats = [
  { label: 'Saldo Atual', value: 'R$ 697,75', color: 'bg-green-500', icon: '💵' },
  { label: 'Contas a Pagar Hoje', value: 'R$ 155,00', color: 'bg-red-500', icon: '⬇️' },
  { label: 'Contas a Receber', value: 'R$ 304,90', color: 'bg-blue-500', icon: '⬆️' },
  { label: 'Agendados Hoje', value: '2', color: 'bg-yellow-500', icon: '📅' },
  { label: 'Orçamentos Pendentes', value: '1', color: 'bg-purple-500', icon: '🧮' },
  { label: 'Reposição de Produtos', value: '1', color: 'bg-teal-500', icon: '🛍️' },
  { label: 'Manutenção de Clientes', value: '0', color: 'bg-green-500', icon: '🔄' },
  { label: 'Inadimplência', value: '2', color: 'bg-red-500', icon: '👎' },
]

const atalhos = [
  { label: 'CLIENTES', icon: '👥', to: '/clientes' },
  { label: 'AGENDA', icon: '📅', to: '/alugueis' },
  { label: 'ORÇAMENTO', icon: '🧮', to: '/vendas' },
  { label: 'VENDAS', icon: '🤝', to: '/vendas' },
  { label: 'CAIXA', icon: '💲', to: '/caixa' },
  { label: 'PRODUTOS', icon: '🛒', to: '/livros' },
]

export default function Dashboard() {
  return (
    <div>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {stats.map((s, i) => (
          <div key={i} className={`${s.color} text-white rounded-lg p-4 relative overflow-hidden cursor-pointer`}>
            <div className="text-2xl font-bold">{s.value}</div>
            <div className="text-xs mt-1 opacity-90">{s.label}</div>
            <div className="text-3xl absolute right-3 top-3 opacity-20">{s.icon}</div>
            <div className="text-xs mt-3 bg-black/20 -mx-4 -mb-4 px-4 py-1">Mais info →</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-px bg-gray-200 rounded-lg overflow-hidden mb-4">
        {atalhos.map((a, i) => (
          <button key={i} className="flex items-center gap-3 p-4 bg-white hover:bg-blue-50 transition-colors">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-xl">
              {a.icon}
            </div>
            <span className="font-medium text-sm text-gray-700">{a.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="text-sm font-medium text-red-600 mb-3">⚠️ Aluguéis em Atraso</div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-2 text-xs text-gray-500">Cliente</th>
              <th className="text-left p-2 text-xs text-gray-500">Livro</th>
              <th className="text-left p-2 text-xs text-gray-500">Vencimento</th>
              <th className="text-left p-2 text-xs text-gray-500">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t"><td className="p-2">Carlos Mendes</td><td className="p-2">JavaScript: The Good Parts</td><td className="p-2">19/06/2026</td><td className="p-2"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-xs">Atrasado</span></td></tr>
            <tr className="border-t"><td className="p-2">Carlos Mendes</td><td className="p-2">Redes de Computadores</td><td className="p-2">19/06/2026</td><td className="p-2"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-xs">Atrasado</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}