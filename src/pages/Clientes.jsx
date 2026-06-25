const clientes = [
  { id: 1, nome: 'Ana Lima', cpf: '123.456.789-00', tel: '(98) 99999-1111', email: 'ana@email.com', status: 'ativo' },
  { id: 2, nome: 'Carlos Mendes', cpf: '987.654.321-00', tel: '(98) 98888-2222', email: 'carlos@email.com', status: 'inadimplente' },
  { id: 3, nome: 'Beatriz Costa', cpf: '111.222.333-44', tel: '(98) 97777-3333', email: 'bea@email.com', status: 'ativo' },
  { id: 4, nome: 'Diego Rocha', cpf: '555.666.777-88', tel: '(98) 96666-4444', email: 'diego@email.com', status: 'ativo' },
  { id: 5, nome: 'Fernanda Alves', cpf: '222.333.444-55', tel: '(98) 95555-5555', email: 'fer@email.com', status: 'ativo' },
]

export default function Clientes() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-800">👥 Clientes</h2>
        <button className="bg-blue-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">+ Novo Cliente</button>
      </div>
      <div className="mb-3">
        <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white" placeholder="Buscar cliente..." />
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 text-xs text-gray-500">#</th>
              <th className="text-left p-3 text-xs text-gray-500">Nome</th>
              <th className="text-left p-3 text-xs text-gray-500">CPF</th>
              <th className="text-left p-3 text-xs text-gray-500">Telefone</th>
              <th className="text-left p-3 text-xs text-gray-500">Email</th>
              <th className="text-left p-3 text-xs text-gray-500">Status</th>
              <th className="text-left p-3 text-xs text-gray-500">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map(c => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{c.id}</td>
                <td className="p-3 font-medium">{c.nome}</td>
                <td className="p-3">{c.cpf}</td>
                <td className="p-3">{c.tel}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">
                  {c.status === 'ativo'
                    ? <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">Ativo</span>
                    : <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-xs">Inadimplente</span>}
                </td>
                <td className="p-3 flex gap-2">
                  <button className="border border-gray-200 px-2 py-1 rounded text-xs hover:bg-gray-100">✏️ Editar</button>
                  <button className="border border-red-200 text-red-600 px-2 py-1 rounded text-xs hover:bg-red-50">🗑️ Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}