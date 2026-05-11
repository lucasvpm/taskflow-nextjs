# Gerenciador de Tarefas

> ⚠️ **Projeto em construção ativo.** Funcionalidades estão sendo adicionadas progressivamente. Muita coisa ainda não funciona, está incompleta ou pode mudar sem aviso. Não utilize em produção.

Um gerenciador de tarefas e projetos web, construído com Next.js 16, React 19, PostgreSQL e Prisma. O objetivo é oferecer uma plataforma colaborativa onde equipes possam criar, acompanhar e organizar tarefas com controle de status, prioridade, responsáveis e prazos.

---

## Índice

- [Status do projeto](#status-do-projeto)
- [O que já funciona](#o-que-já-funciona)
- [O que ainda está sendo construído](#o-que-ainda-está-sendo-construído)
- [Stack](#stack)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como rodar localmente](#como-rodar-localmente)
- [Banco de dados](#banco-de-dados)
- [Usuários de teste](#usuários-de-teste)
- [Variáveis de ambiente](#variáveis-de-ambiente)

---

## Status do projeto

🚧 **Em desenvolvimento — versão 0.1.0**

Este projeto está em fase inicial de construção. A base de autenticação e o CRUD de tarefas estão funcionando, mas a maior parte das funcionalidades planejadas (Kanban, filtros, comentários, anexos, notificações, dashboard com métricas) ainda não foi implementada. O código muda com frequência.

---

## O que já funciona

### Autenticação
- Cadastro de novos usuários com e-mail e senha
- Login com validação de credenciais e geração de sessão via JWT (biblioteca `jose`)
- Senhas armazenadas com hash seguro usando `argon2id`
- Logout com invalidação da sessão
- Proteção de rotas: páginas do app redirecionam para `/login` se não houver sessão ativa

### Tarefas
- Listagem de tarefas do usuário autenticado, ordenadas por data de criação
- Criação de tarefas via modal com os campos: título, descrição, status, prioridade e prazo
- Edição de tarefas existentes pelo mesmo modal, pré-preenchido com os dados atuais
- Atualização otimista: a lista reflete as mudanças imediatamente, sem recarregar a página
- Visualização em tabela responsiva com colunas progressivas (menos colunas em telas menores)
- Badges de status com cores distintas (A fazer, Em andamento, Em revisão, Concluído)
- Indicadores visuais de prioridade (Baixa, Média, Alta, Urgente)
- Exibição do responsável com avatar inicial e nome
- Formatação de datas em português (pt-BR)

### API REST
- `POST /api/tasks` — cria uma tarefa vinculada ao usuário da sessão
- `PATCH /api/tasks/[id]` — atualiza uma tarefa (somente o próprio dono pode editar)
- `POST /api/auth/login` — autentica e cria sessão
- `POST /api/auth/register` — cadastra novo usuário
- `POST /api/auth/logout` — encerra a sessão

### Interface
- Sidebar de navegação com links para Dashboard e Tarefas
- Layout responsivo com suporte a mobile
- Sistema de ícones com SVGs customizados
- Design system com tokens de cor, tipografia e componentes base (Button, Input, Badge, Table, Card)
- Tema escuro/claro via variáveis CSS

---

## O que ainda está sendo construído

> Tudo abaixo está planejado mas **ainda não foi implementado**.

### Tarefas
- [ ] Exclusão de tarefas
- [ ] Filtros por status, prioridade e responsável
- [ ] Busca por título
- [ ] Ordenação por colunas
- [ ] Visualização em Kanban (arrastar e soltar entre colunas)
- [ ] Visualização em grid de cards
- [ ] Paginação ou scroll infinito na listagem
- [ ] Atribuição de tarefa a outros usuários (não apenas ao próprio)

### Comentários e Anexos
- [ ] Adicionar comentários em tarefas (modelo já existe no banco)
- [ ] Upload e listagem de anexos por tarefa (modelo já existe no banco)
- [ ] Exclusão de comentários e anexos

### Projetos
- [ ] Listagem de projetos
- [ ] Criação e edição de projetos
- [ ] Associação de tarefas a projetos
- [ ] Filtrar tarefas por projeto
- [ ] Página de detalhe do projeto

### Dashboard
- [ ] Métricas e contadores (total de tarefas, por status, por prioridade)
- [ ] Gráficos de progresso
- [ ] Tarefas com prazo próximo
- [ ] Atividade recente

### Usuários e Perfil
- [ ] Página de perfil do usuário
- [ ] Edição de nome e avatar
- [ ] Troca de senha
- [ ] Listagem de membros da equipe
- [ ] Controle de permissões por papel (Admin, Manager, Member — roles já existem no banco)

### Infraestrutura
- [ ] Notificações em tempo real (WebSocket ou polling)
- [ ] E-mails transacionais (confirmação de cadastro, notificação de tarefa atribuída)
- [ ] Testes automatizados (unitários e de integração)
- [ ] Deploy configurado
- [ ] Documentação da API

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16.2 (App Router) |
| UI | React 19 |
| Estilização | Tailwind CSS 4 |
| Banco de dados | PostgreSQL |
| ORM | Prisma 7 com adapter `@prisma/adapter-pg` |
| Autenticação | JWT via `jose`, hash com `argon2` |
| Componentes | shadcn/ui (base), componentes próprios |
| Linting/Formato | Biome |
| Gerenciador de pacotes | pnpm |

---

## Estrutura do projeto

```
src/
├── app/
│   ├── (app)/                  # Rotas protegidas (requer autenticação)
│   │   ├── dashboard/          # Página de dashboard (em construção)
│   │   ├── tarefas/            # Listagem e gestão de tarefas
│   │   └── layout.tsx          # Layout com sidebar
│   ├── (auth)/                 # Rotas públicas de autenticação
│   │   ├── login/
│   │   └── registro/
│   └── api/
│       ├── auth/
│       │   ├── login/
│       │   ├── logout/
│       │   └── register/
│       └── tasks/
│           ├── route.ts         # POST /api/tasks
│           └── [id]/
│               └── route.ts     # PATCH /api/tasks/[id]
├── components/
│   ├── tasks/
│   │   ├── index.tsx            # Tabela de tarefas
│   │   └── task-modal.tsx       # Modal de criação/edição
│   ├── icons/                   # SVGs customizados
│   ├── sidebar/                 # Navegação lateral
│   └── ui/                      # Componentes base (Button, Input, Badge...)
├── contexts/
│   └── tasks-context.tsx        # Estado global das tarefas
└── lib/
    ├── auth/                    # JWT, hash, sessão, sanitização
    ├── prisma.ts                # Client do Prisma
    └── utils.ts                 # Utilitários (cn, etc.)

prisma/
├── schema.prisma                # Modelos: User, Project, Task, Comment, Attachment
├── seed.ts                      # Dados iniciais para desenvolvimento
└── migrations/                  # Histórico de migrações do banco
```

---

## Como rodar localmente

**Pré-requisitos:** Node.js 20+, pnpm, PostgreSQL rodando localmente.

```bash
# 1. Clone o repositório
git clone <url-do-repo>
cd gerenciador

# 2. Instale as dependências
pnpm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# edite o .env com sua DATABASE_URL e JWT_SECRET

# 4. Execute as migrações
pnpm prisma:migrate

# 5. Popule o banco com dados de teste
pnpm prisma:seed

# 6. Inicie o servidor de desenvolvimento
pnpm dev
```

Acesse `http://localhost:3000`.

---

## Banco de dados

O schema atual contempla cinco modelos:

- **User** — usuários com papéis (Admin, Manager, Member), hash de senha e controle de atividade
- **Project** — projetos com nome e cor identificadora
- **Task** — tarefas com título, descrição, status, prioridade, prazo, projeto e responsável
- **Comment** — comentários associados a tarefas e autores
- **Attachment** — anexos associados a tarefas com URL do arquivo

Os modelos de `Comment` e `Attachment` existem no banco mas ainda não têm interface ou API implementadas.

---

## Usuários de teste

Após rodar o seed (`pnpm prisma:seed`), os seguintes usuários estarão disponíveis:

| E-mail | Senha | Papel |
|---|---|---|
| admin@email.com | 12345678 | Admin |
| ana@email.com | 12345678 | Member |
| bruno@email.com | 12345678 | Manager |

---

## Variáveis de ambiente

```env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/gerenciador
JWT_SECRET=seu_segredo_jwt_aqui
```
