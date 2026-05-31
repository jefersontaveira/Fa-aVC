import React, { useState } from 'react';
import CardTarefa from './CardTarefa';

export default function CardGrupo({ grupo, tarefasDoGrupo, onApagarGrupo, onEditarGrupo, onAdicionarTarefa, onDeletarTarefa, onEditarTarefa }) {
  const [editando, setEditando] = useState(false);
  const [nomeGrupo, setNomeGrupo] = useState(grupo.nome);

  const [adicionandoTarefa, setAdicionandoTarefa] = useState(false);
  const [novaTarefaTitulo, setNovaTarefaTitulo] = useState('');

  const handleSalvarEdicao = () => {
    if (nomeGrupo.trim() !== '') {
      onEditarGrupo(grupo.id, nomeGrupo);
      setEditando(false);
    }
  };

  const handleAdicionarTarefa = () => {
    if (novaTarefaTitulo.trim() !== '') {
      onAdicionarTarefa(novaTarefaTitulo, grupo.id);
      setNovaTarefaTitulo('');
      setAdicionandoTarefa(false);
    }
  };

  return (
    <div className="bg-[#1a1a1a] border border-neon/30 rounded-xl p-5 mb-6 shadow-lg">

      <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
        {editando ? (
          <div className="flex gap-2 w-full mr-4">
            <input
              type="text"
              value={nomeGrupo}
              onChange={(e) => setNomeGrupo(e.target.value)}
              // <-- ESCUTANDO TECLAS PARA EDITAR O GRUPO
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSalvarEdicao();
                if (e.key === 'Escape') {
                  setEditando(false);
                  setNomeGrupo(grupo.nome); // reseta ao cancelar
                }
              }}
              className="bg-[#242424] text-white p-1 rounded border border-neon/50 w-full focus:outline-none"
              autoFocus
            />
            <button onClick={handleSalvarEdicao} className="text-neon hover:text-white">💾</button>
            <button onClick={() => { setEditando(false); setNomeGrupo(grupo.nome); }} className="text-red-400 hover:text-white">❌</button>
          </div>
        ) : (
          <h2 className="text-2xl font-bold text-[#FFD700] tracking-wide">{grupo.nome}</h2>
        )}

        {!editando && (
          <div className="flex gap-3 text-lg">
            <button onClick={() => setAdicionandoTarefa(!adicionandoTarefa)} title="Adicionar Tarefa" className="hover:scale-110 transition-transform">➕</button>
            <button onClick={() => setEditando(true)} title="Editar Grupo" className="hover:scale-110 transition-transform">✏️</button>
            <button onClick={() => onApagarGrupo(grupo.id)} title="Apagar Grupo" className="hover:scale-110 transition-transform">🗑️</button>
          </div>
        )}
      </div>

      {adicionandoTarefa && (
        <div className="flex gap-2 mb-4 bg-[#242424] p-3 rounded-lg border border-neon/20">
          <input
            type="text"
            placeholder="Nova tarefa..."
            value={novaTarefaTitulo}
            onChange={(e) => setNovaTarefaTitulo(e.target.value)}
            // <-- ESCUTANDO TECLAS PARA ADICIONAR TAREFA
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdicionarTarefa();
              if (e.key === 'Escape') setAdicionandoTarefa(false);
            }}
            className="bg-transparent text-white w-full focus:outline-none"
            autoFocus
          />
          <button onClick={handleAdicionarTarefa} className="bg-neon text-black px-3 py-1 rounded font-bold hover:bg-[#32e012]">
            Salvar
          </button>
        </div>
      )}

      <div className="space-y-3">
        {tarefasDoGrupo.length > 0 ? (
          tarefasDoGrupo.map(tarefa => (
            <CardTarefa
              key={tarefa.id}
              tarefa={tarefa}
              onDeletar={onDeletarTarefa}
              onEditar={onEditarTarefa}
            />
          ))
        ) : (
          <p className="text-gray-500 text-sm italic">Nenhuma tarefa neste grupo ainda.</p>
        )}
      </div>
    </div>
  );
}