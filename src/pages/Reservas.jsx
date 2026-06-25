const reservas = [
  { id: 1, cliente: 'Beatriz Costa', livro: 'Clean Code', data: '20/06/2026' },
  { id: 2, cliente: 'Fernanda Alves', livro: 'JavaScript: The Good Parts', data: '22/06/2026' },
]

export default function Reservas() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-800">🔖 Reservas</h2>
        <button className="bg-blue-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">+ Nova Reserva</button>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 text-xs text-gray-500">#</th>
              <th className="text-left p-3 text-xs text-gray-500">Cliente</th>
              <th className="text-left p-3 text-xs text-gray-500">Livro</th>
              <th className="text-left p-3 text-xs text-gray-500">Data da Reserva</th>
              <th className="text-left p-3 text-xs text-gray-500">Status</th>
              <th className="text-left p-3 text-xs text-gray-500">Ações</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map(r => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{r.id}</td>
                <td className="p-3">{r.cliente}</td>
                <td className="p-3">{r.livro}</td>
                <td className="p-3">{r.data}</td>
                <td className="p-3"><span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-xs">Aguardando</span></td>
                <td className="p-3 flex gap-2">
                  <button className="bg-blue-800 text-white px-2 py-1 rounded text-xs hover:bg-blue-700">✅ Confirmar</button>
                  <button className="border border-red-200 text-red-600 px-2 py-1 rounded text-xs hover:bg-red-50">❌ Cancelar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}