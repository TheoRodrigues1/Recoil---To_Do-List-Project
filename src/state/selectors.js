import { selector } from 'recoil';
import { todoListState, todoListFilterState } from './atoms';

// Seletor para obter estatísticas das tarefas
export const todoListStatsState = selector({
  key: 'todoListStatsState',
  get: ({ get }) => {
    const todoList = get(todoListState);
    const totalNum = todoList.length;
    const totalCompletedNum = todoList.filter((item) => item.isComplete).length;
    const totalUncompletedNum = totalNum - totalCompletedNum;
    const percentCompleted = totalNum === 0 ? 0 : (totalCompletedNum / totalNum) * 100;

    return {
      totalNum,
      totalCompletedNum,
      totalUncompletedNum,
      percentCompleted,
    };
  },
});

// Seletor para obter a lista de tarefas filtrada
export const filteredTodoListState = selector({
  key: 'filteredTodoListState',
  get: ({ get }) => {
    const filter = get(todoListFilterState);
    const list = get(todoListState);

    switch (filter) {
      case 'ativas':
        return list.filter((item) => !item.isComplete);
      case 'concluidas':
        return list.filter((item) => item.isComplete);
      default:
        return list;
    }
  },
});
