# To-Do List com React e Recoil

Aplicação de gerenciamento de tarefas desenvolvida com React e Recoil para gerenciamento de estado global.

## 🚀 Funcionalidades

- ✅ Adicionar novas tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Editar tarefas existentes
- ✅ Remover tarefas
- ✅ Filtrar tarefas (Todas, Ativas, Concluídas)
- ✅ Visualizar estatísticas das tarefas

## 🛠️ Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construção de interfaces
- **Recoil** - Biblioteca de gerenciamento de estado global
- **Vite** - Ferramenta de build rápida
- **CSS3** - Estilização moderna com gradientes e animações

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── TodoItem.jsx          # Componente individual da tarefa
│   ├── TodoItemCreator.jsx   # Componente para criar novas tarefas
│   ├── TodoList.jsx          # Lista de tarefas
│   ├── TodoListFilters.jsx   # Filtros de tarefas
│   └── TodoListStats.jsx     # Estatísticas das tarefas
├── state/
│   ├── atoms.js              # Átomos do Recoil
│   └── selectors.js          # Seletores do Recoil
├── App.jsx                   # Componente principal
├── App.css                   # Estilos da aplicação
├── main.jsx                  # Ponto de entrada com RecoilRoot
└── index.css                 # Estilos globais
```

## 🧪 Conceitos do Recoil Aplicados

### Átomos (atoms.js)
- `todoListState` - Armazena a lista de tarefas
- `todoListFilterState` - Armazena o filtro atual (todas/ativas/concluídas)

### Seletores (selectors.js)
- `todoListStatsState` - Calcula estatísticas das tarefas
- `filteredTodoListState` - Retorna lista filtrada baseada no filtro atual

### RecoilRoot
- Provedor configurado em `main.jsx` que envolve toda a aplicação

## 🎯 Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

3. Acesse no navegador:
```
http://localhost:3000
```

## 📝 Como Usar

1. **Adicionar Tarefa**: Digite no campo de texto e clique em "Adicionar" ou pressione Enter
2. **Concluir Tarefa**: Clique no checkbox ao lado da tarefa
3. **Editar Tarefa**: Clique no texto da tarefa (apenas tarefas não concluídas)
4. **Remover Tarefa**: Clique no botão "Remover"
5. **Filtrar**: Use os botões "Todas", "Ativas" ou "Concluídas"

## 🎨 Características

- Interface moderna e responsiva
- Animações suaves nas interações
- Gradientes coloridos
- Design intuitivo e amigável
- Estatísticas em tempo real
