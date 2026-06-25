const livros = [
  { id: 1, isbn: '978-0-13-468599-1', nome: 'Clean Code', editora: 'Prentice Hall', autor: 'Robert C. Martin', ano: 2008, assunto: 'Desenvolvimento', tipo: 'compra/aluguel', origem: 'importado', qtd: 5, venda: 89.90, aluguel: 12.00 },
  { id: 2, isbn: '978-0-596-51774-8', nome: 'JavaScript: The Good Parts', editora: "O'Reilly", autor: 'Douglas Crockford', ano: 2008, assunto: 'Internet', tipo: 'compra/aluguel', origem: 'importado', qtd: 3, venda: 75.00, aluguel: 10.00 },
  { id: 3, isbn: '978-85-7522-408-3', nome: 'Banco de Dados Relacional', editora: 'Novatec', autor: 'José Fabris', ano: 2015, assunto: 'Banco de Dados', tipo: 'aluguel', origem: 'nacional', qtd: 8, venda: null, aluguel: 8.00 },
  { id: 4, isbn: '978-0-13-235088-4', nome: 'The Pragmatic Programmer', editora: 'Addison-Wesley', autor: 'Hunt & Thomas', ano: 2019, assunto: 'Desenvolvimento', tipo: 'compra', origem: 'importado', qtd: 2, venda: 120.00, aluguel: null },
  { id: 5, isbn: '978-85-508-1010-0', nome: 'Redes de Computadores', editora: 'Bookman', autor: 'Andrew Tanenbaum', ano: 2011, assunto: 'Redes', tipo: 'compra/aluguel', origem: 'nacional', qtd: 6, venda: 95.00, aluguel: 11.00 },
]

export default function Livros() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-800">📚 Livros</h2>
        <button className="bg-blue-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">+ Novo Livro</button>
      </div>
      <div className="mb-3">
        <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white" placeholder="Buscar livro, autor, assunto..." />
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 text-xs text-gray-500">Título</th>
              <th className="text-left p-3 text-xs text-gray-500">Autor</th>
              <th className="text-left p-3 text-xs text-gray-500">Assunto</th>
              <th className="text-left p-3 text-xs text-gray-500">Tipo</th>
              <th className="text-left p-3 text-xs text-gray-500">Origem</th>
              <th className="text-left p-3 text-xs text-gray-500">Qtd</th>
              <th className="text-left p-3 text-xs text-gray-500">Venda</th>
              <th className="text-left p-3 text-xs text-gray-500">Aluguel</th>
              <th className="text-left p-3 text-xs text-gray-500">Ações</th>
            </tr>
          </thead>
          <tbody>
            {livros.map(l => (
              <tr key={l.id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  <div className="font-medium">{l.nome}</div>
                  <div className="text-xs text-gray-400">{l.editora} · {l.ano}</div>
                </td>
                <td className="p-3">{l.autor}</td>
                <td className="p-3"><span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{l.assunto}</span></td>
                <td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">{l.tipo}</span></td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs ${l.origem === 'nacional' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{l.origem}</span></td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${l.qtd <= 2 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{l.qtd}</span></td>
                <td className="p-3">{l.venda ? `R$ ${l.venda.toFixed(2)}` : '—'}</td>
                <td className="p-3">{l.aluguel ? `R$ ${l.aluguel.toFixed(2)}` : '—'}</td>
                <td className="p-3 flex gap-2">
                  <button className="border border-gray-200 px-2 py-1 rounded text-xs hover:bg-gray-100">✏️</button>
                  <button className="border border-red-200 text-red-600 px-2 py-1 rounded text-xs hover:bg-red-50">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}