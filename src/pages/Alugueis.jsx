const alugueis = [
  { id: 1, cliente: 'Ana Lima', livro: 'Clean Code', inicio: '10/06/2026', vencimento: '24/06/2026', status: 'ativo' },
  { id: 2, cliente: 'Carlos Mendes', livro: 'JavaScript: The Good Parts', inicio: '05/06/2026', vencimento: '19/06/2026', status: 'atrasado' },
  { id: 3, cliente: 'Carlos Mendes', livro: 'Redes de Computadores', inicio: '05/06/2026', vencimento: '19/06/2026', status: 'atrasado' },
  { id: 4, cliente: 'Diego Rocha', livro: 'Clean Code', inicio: '15/06/2026', vencimento: '29/06/2026', status: 'ativo' },
  { id: 5, cliente: 'Ana Lima', livro: 'Redes de Computadores', inicio: '10/06/2026', vencimento: '24/06/2026', status: 'ativo' },
]

export default function Alugueis() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-800">📅 Aluguéis</h2>
        <button className="bg-blue-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">+ Novo Aluguel</button>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium">5</div><div className="text-xs text-gray-500 mt-1">Aluguéis Ativos</div></div>
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium text-red-600">2</div><div className="text-xs text-gray-500 mt-1">Em Atraso</div></div>
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium">2</div><div className="text-xs text-gray-500 mt-1">Reservas Pendentes</div></div>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 text-xs text-gray-500">#</th>
              <th className="text-left p-3 text-xs text-gray-500">Cliente</th>
              <th className="text-left p-3 text-xs text-gray-500">Livro</th>
              <th className="text-left p-3 text-xs text-gray-500">Início</th>
              <th className="text-left p-3 text-xs text-gray-500">Vencimento</th>
              <th className="text-left p-3 text-xs text-gray-500">Status</th>
              <th className="text-left p-3 text-xs text-gray-500">Ações</th>
            </tr>
          </thead>
          <tbody>
            {alugueis.map(a => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{a.id}</td>
                <td className="p-3">{a.cliente}</td>
                <td className="p-3">{a.livro}</td>
                <td className="p-3">{a.inicio}</td>
                <td className="p-3">{a.vencimento}</td>
                <td className="p-3">
                  {a.status === 'ativo'
                    ? <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">Ativo</span>
                    : <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-xs">Atrasado</span>}
                </td>
                <td className="p-3 flex gap-2">
                  <button className="border border-gray-200 px-2 py-1 rounded text-xs hover:bg-gray-100">🔄 Renovar</button>
                  <button className="bg-blue-800 text-white px-2 py-1 rounded text-xs hover:bg-blue-700">✅ Devolver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}