import { useRecoilValue } from 'recoil';
import { filteredTodoListState } from '../state/selectors';
import TodoItem from './TodoItem';

function TodoList() {
  const todoList = useRecoilValue(filteredTodoListState);

  return (
    <div className="todo-list">
      {todoList.length === 0 ? (
        <p className="empty-message">Nenhuma tarefa encontrada</p>
      ) : (
        todoList.map((todoItem) => <TodoItem key={todoItem.id} item={todoItem} />)
      )}
    </div>
  );
}

export default TodoList;
