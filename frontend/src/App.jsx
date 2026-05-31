import React, { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import BarraEntrada from "./components/tarefas/BarraEntrada";
import CardGrupo from "./components/tarefas/CardGrupo";
import CardTarefa from "./components/tarefas/CardTarefa";
import ModalGrupo from "./components/tarefas/ModalGrupo";
import ModalConfirmacao from "./components/tarefas/ModalConfirmacao";

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [grupos, setGrupos] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [exclusao, setExclusao] = useState({ aberto: false, id: null, tipo: '', mensagem: '' });

  const dataAtual = new Date().toLocaleDateString('pt-PT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Busca inicial dos dados
  useEffect(() => {
    recarregarDados();
  }, []);

  const recarregarDados = async () => {
    try {
      const resTarefas = await fetch("http://localhost:8000/api/tarefas/");
      const dataTarefas = await resTarefas.json();
      setTarefas(dataTarefas);

      const resGrupos = await fetch("http://localhost:8000/api/grupos/");
      const dataGrupos = await resGrupos.json();
      setGrupos(dataGrupos);
    } catch (erro) {
      console.error("Erro ao buscar dados:", erro);
    }
  };

  // --- FUNÇÕES DE GRUPO ---
  const adicionarGrupo = async (nome) => {
    try {
      await fetch("http://localhost:8000/api/grupos/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome }),
      });
      recarregarDados();
      setModalAberto(false);
    } catch (erro) {
      console.error("Erro ao adicionar grupo:", erro);
    }
  };

  const apagarGrupo = (id) => {
    setExclusao({
      aberto: true,
      id: id,
      tipo: 'grupos',
      mensagem: 'Deseja apagar este grupo? TODAS as tarefas dentro dele serão perdidas permanentemente!'
    });
  };

  const editarGrupo = async (id, novoNome) => {
    try {
      await fetch(`http://localhost:8000/api/grupos/${id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: novoNome }),
      });
      recarregarDados();
    } catch (erro) {
      console.error("Erro ao editar grupo:", erro);
    }
  };

  // --- FUNÇÕES DE TAREFA ---
  const adicionarTarefa = async (titulo, grupoId = null) => {
    try {
      await fetch("http://localhost:8000/api/tarefas/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, grupo: grupoId || null }),
      });
      recarregarDados();
    } catch (erro) {
      console.error("Erro ao adicionar tarefa:", erro);
    }
  };

  const deletarTarefa = (id) => {
    setExclusao({
      aberto: true,
      id: id,
      tipo: 'tarefas',
      mensagem: 'Deseja apagar esta tarefa?'
    });
  };

  const executarExclusao = async () => {
    try {
      // Usa o tipo salvo no estado para saber em qual endpoint bater (grupos ou tarefas)
      await fetch(`http://localhost:8000/api/${exclusao.tipo}/${exclusao.id}/`, {
        method: "DELETE"
      });
      recarregarDados();
      setExclusao({ aberto: false, id: null, tipo: '', mensagem: '' }); // Fecha o modal
    } catch (erro) {
      console.error(`Erro ao apagar ${exclusao.tipo}:`, erro);
    }
  };

  const editarTarefa = async (id, novoTitulo) => {
    try {
      await fetch(`http://localhost:8000/api/tarefas/${id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo: novoTitulo }),
      });
      recarregarDados();
    } catch (erro) {
      console.error("Erro ao editar tarefa:", erro);
    }
  };

  // Filtra as tarefas que não pertencem a nenhum grupo
  const tarefasSoltas = tarefas.filter((t) => !t.grupo);

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto p-4 mt-8">
        <div className="mb-8 border-b border-gray-800 pb-4">
          <h1 className="text-4xl font-bold text-[#FFD700] tracking-wide">O Meu Dia</h1>
          <p className="text-neon text-lg capitalize mt-1 opacity-80">{dataAtual}</p>
        </div>

        {/* Barra de Adicionar Tarefa/Grupo */}
        <BarraEntrada
          onAdicionarTarefa={adicionarTarefa}
          onAbrirModalGrupo={() => setModalAberto(true)}
        />

        {/* Listagem de Tarefas Soltas */}
        <div className="mb-10 space-y-3">
          {tarefasSoltas.map((tarefa) => (
            <CardTarefa
              key={tarefa.id}
              tarefa={tarefa}
              onDeletar={deletarTarefa}
              onEditar={editarTarefa}
            />
          ))}
        </div>

        {/* Listagem de Grupos */}
        <div>
          {grupos.map((grupo) => (
            <CardGrupo
              key={grupo.id}
              grupo={grupo}
              tarefasDoGrupo={tarefas.filter((t) => t.grupo === grupo.id || t.grupo?.id === grupo.id)}
              onApagarGrupo={apagarGrupo}
              onEditarGrupo={editarGrupo}
              onAdicionarTarefa={adicionarTarefa}
              onDeletarTarefa={deletarTarefa}
              onEditarTarefa={editarTarefa}
            />
          ))}
        </div>
      </main>

      {/* Modal de Novo Grupo */}
      {modalAberto && (
        <ModalGrupo
          onFechar={() => setModalAberto(false)}
          onSalvar={adicionarGrupo}
        />
      )} {/* <-- Esse fechamento duplo (parêntese e chave) é obrigatório aqui! */}

      {/* NOVO: Modal de Confirmação de Exclusão */}
      <ModalConfirmacao
        isOpen={exclusao.aberto}
        mensagem={exclusao.mensagem}
        onFechar={() => setExclusao({ aberto: false, id: null, tipo: '', mensagem: '' })}
        onConfirmar={executarExclusao}
      />


    </div>
  );
}