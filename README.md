# FaçaVC 🚀

Um sistema moderno e elegante para gestão de tarefas do dia a dia, metas e sonhos, inspirado no conceito do Microsoft To Do.

## 🎨 Identidade Visual e UI/UX
O sistema foi desenhado com uma abordagem *mobile-first*, garantindo uma experiência fluida em qualquer dispositivo. A identidade visual conta com:
- **Fundo:** Dark Mode profundo (`#121212`) para conforto visual.
- **Ações e Sucesso:** Verde Neon vibrante (`#39FF14`).
- **Destaques e Sonhos:** Dourado elegante (`#FFD700` / `#D4AF37`).

## 🛠️ Tecnologias Utilizadas

O projeto está dividido numa arquitetura moderna, separando a API do interface do utilizador.

**Backend (API REST):**
- Python
- Django & Django REST Framework (DRF)
- Base de Dados: SQLite 
- Painel Administrativo: Tema Jazzmin (configurado com a paleta *Cyborg*)
- CORS Headers 

**Frontend (Interface):**
- React JS
- Vite (Ferramenta de build super rápida) 
- Tailwind CSS v4 (Estilização baseada em utilitários)

## ✨ Funcionalidades Atuais

- **Visão "O Meu Dia":** Cabeçalho dinâmico com a data atual.
- **CRUD de Tarefas:** Adicionar, editar, apagar e marcar tarefas como concluídas.
- **Gestão de Grupos:** Agrupamento de tarefas em categorias personalizadas.
- **Interatividade:** - Modais de confirmação de exclusão para prevenir perdas acidentais de dados.
  - Efeito "Cascata": Ao apagar um grupo, todas as tarefas no seu interior são apagadas.
  - Suporte a atalhos de teclado (teclas `Enter` para confirmar e `Esc` para cancelar) em todas as edições e pop-ups.

## 🚀 Como executar o projeto localmente

### 1. Backend (Django)
Navegue até à pasta `backend` e inicie o ambiente virtual:
```bash
cd backend
# Ative o seu ambiente virtual (ex: venv\Scripts\activate no Windows)
pip install django djangorestframework django-cors-headers django-jazzmin
python manage.py migrate
python manage.py runserver