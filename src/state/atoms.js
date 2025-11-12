import { atom } from 'recoil';

// Átomo para armazenar a lista de tarefas
export const todoListState = atom({
  key: 'todoListState',
  default: [],
});

// Átomo para armazenar o filtro atual
export const todoListFilterState = atom({
  key: 'todoListFilterState',
  default: 'todas', // 'todas', 'ativas', 'concluidas'
});
