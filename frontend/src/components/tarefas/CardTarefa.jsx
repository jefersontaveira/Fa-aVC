import React, { useState, useEffect } from 'react';

export default function CardTarefa({ tarefa, onDeletar, onEditar }) {
  const [editando, setEditando] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState(tarefa.titulo || '');

  useEffect(() => {
    setNovoTitulo(tarefa.titulo || '');
  }, [tarefa.titulo]);

  const handleSalvar = () => {
    if (novoTitulo.trim() !== '') {
      onEditar(tarefa.id, novoTitulo);
      setEditando(false);
    }
  };

  const handleCancelar = () => {
    setNovoTitulo(tarefa.titulo || '');
    setEditando(false);
  };

  // Escuta as teclas Enter e Esc
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSalvar();
    if (e.key === 'Escape') handleCancelar();
  };

  return (
    <div className="bg-[#242424] border border-gray-700 p-4 rounded-lg flex justify-between items-center shadow-sm hover:border-neon/50 transition-colors">

      <div className="flex-1 mr-4">
        {editando ? (
          <div className="flex gap-2 w-full">
            <input
              type="text"
              value={novoTitulo}
              onChange={(e) => setNovoTitulo(e.target.value)}
              onKeyDown={handleKeyDown} // <-- ADICIONADO AQUI
              className="bg-[#1a1a1a] text-white p-2 rounded border border-neon/50 w-full focus:outline-none focus:border-neon"
              autoFocus
            />
            <button onClick={handleSalvar} className="text-neon hover:text-[#32e012] font-bold">💾</button>
            <button onClick={handleCancelar} className="text-red-400 hover:text-red-500 font-bold">❌</button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <input type="checkbox" className="w-5 h-5 accent-neon cursor-pointer" />
            <div className="flex flex-col">
              <span className="text-gray-200 text-lg">{tarefa.titulo}</span>
              <span className="text-gray-500 text-xs mt-1">📅 {tarefa.data}</span>
            </div>
          </div>
        )}
      </div>

      {!editando && (
        <div className="flex gap-3 text-lg">
          <button title="Configurações (Repetição)" className="hover:scale-110 transition-transform">⚙️</button>
          <button onClick={() => setEditando(true)} title="Editar Tarefa" className="hover:scale-110 transition-transform">✏️</button>
          <button onClick={() => onDeletar(tarefa.id)} title="Excluir Tarefa" className="hover:scale-110 transition-transform">🗑️</button>
        </div>
      )}
    </div>
  );
}