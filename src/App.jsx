import TodoItemCreator from './components/TodoItemCreator';
import TodoList from './components/TodoList';
import TodoListFilters from './components/TodoListFilters';
import TodoListStats from './components/TodoListStats';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>📝 Lista de Tarefas</h1>
        <TodoListStats />
        <TodoItemCreator />
        <TodoListFilters />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
