const movimentos = [
  { hora: '08:30', descricao: 'Aluguel — Clean Code (Ana Lima)', tipo: 'entrada', valor: 12.00 },
  { hora: '09:15', descricao: 'Venda — The Pragmatic Programmer (Diego Rocha)', tipo: 'entrada', valor: 89.90 },
  { hora: '10:00', descricao: 'Pagamento Fornecedor — Novatec', tipo: 'saida', valor: 155.00 },
  { hora: '11:45', descricao: 'Renovação Aluguel — Redes (Fernanda Alves)', tipo: 'entrada', valor: 11.00 },
  { hora: '14:20', descricao: 'Venda — Redes de Computadores (Beatriz Costa)', tipo: 'entrada', valor: 95.00 },
  { hora: '15:00', descricao: 'Multa por Atraso — Carlos Mendes', tipo: 'multa', valor: 25.00 },
]

export default function Caixa() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-medium text-gray-800">💰 Caixa</h2>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium text-green-600">R$ 697,75</div><div className="text-xs text-gray-500 mt-1">Saldo Atual</div></div>
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium text-green-600">R$ 304,90</div><div className="text-xs text-gray-500 mt-1">Entradas do Dia</div></div>
        <div className="bg-white rounded-lg border border-gray-200 p-4"><div className="text-2xl font-medium text-red-600">R$ 155,00</div><div className="text-xs text-gray-500 mt-1">Saídas do Dia</div></div>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 text-sm font-medium">Movimentações de Hoje</div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 text-xs text-gray-500">Hora</th>
              <th className="text-left p-3 text-xs text-gray-500">Descrição</th>
              <th className="text-left p-3 text-xs text-gray-500">Tipo</th>
              <th className="text-left p-3 text-xs text-gray-500">Valor</th>
            </tr>
          </thead>
          <tbody>
            {movimentos.map((m, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                <td className="p-3 text-gray-500">{m.hora}</td>
                <td className="p-3">{m.descricao}</td>
                <td className="p-3">
                  {m.tipo === 'entrada' && <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">Entrada</span>}
                  {m.tipo === 'saida' && <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-xs">Saída</span>}
                  {m.tipo === 'multa' && <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-xs">Multa</span>}
                </td>
                <td className={`p-3 font-medium ${m.tipo === 'saida' ? 'text-red-600' : 'text-green-600'}`}>
                  {m.tipo === 'saida' ? '- ' : '+ '}R$ {m.valor.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}