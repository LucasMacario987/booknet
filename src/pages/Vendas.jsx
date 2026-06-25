const vendas = [
  { id: 1, cliente: 'Ana Lima', livro: 'The Pragmatic Programmer', data: '12/06/2026', valor: 120.00, forma: 'cartão' },
  { id: 2, cliente: 'Diego Rocha', livro: 'Clean Code', data: '18/06/2026', valor: 89.90, forma: 'pix' },
  { id: 3, cliente: 'Beatriz Costa', livro: 'Redes de Computadores', data: '20/06/2026', valor: 95.00, forma: 'dinheiro' },
]

export default function Vendas() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-800">🛒 Vendas</h2>
        <button className="bg-blue-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">+ Nova Venda</button>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium">3</div><div className="text-xs text-gray-500 mt-1">Vendas este mês</div></div>
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium">R$ 304,90</div><div className="text-xs text-gray-500 mt-1">Receita do mês</div></div>
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium">R$ 101,63</div><div className="text-xs text-gray-500 mt-1">Ticket médio</div></div>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 text-xs text-gray-500">#</th>
              <th className="text-left p-3 text-xs text-gray-500">Cliente</th>
              <th className="text-left p-3 text-xs text-gray-500">Livro</th>
              <th className="text-left p-3 text-xs text-gray-500">Data</th>
              <th className="text-left p-3 text-xs text-gray-500">Valor</th>
              <th className="text-left p-3 text-xs text-gray-500">Pagamento</th>
            </tr>
          </thead>
          <tbody>
            {vendas.map(v => (
              <tr key={v.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{v.id}</td>
                <td className="p-3">{v.cliente}</td>
                <td className="p-3">{v.livro}</td>
                <td className="p-3">{v.data}</td>
                <td className="p-3 font-medium">R$ {v.valor.toFixed(2)}</td>
                <td className="p-3">
                  {v.forma === 'pix' && <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">PIX</span>}
                  {v.forma === 'cartão' && <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">Cartão</span>}
                  {v.forma === 'dinheiro' && <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">Dinheiro</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}