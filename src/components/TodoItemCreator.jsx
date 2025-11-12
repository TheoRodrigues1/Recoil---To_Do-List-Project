import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { todoListState } from '../state/atoms';

let id = 0;
function getId() {
  return id++;
}

function TodoItemCreator() {
  const [inputValue, setInputValue] = useState('');
  const setTodoList = useSetRecoilState(todoListState);

  const addItem = () => {
    if (inputValue.trim() !== '') {
      setTodoList((oldTodoList) => [
        ...oldTodoList,
        {
          id: getId(),
          text: inputValue,
          isComplete: false,
        },
      ]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addItem();
    }
  };

  return (
    <div className="todo-creator">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Digite uma nova tarefa..."
        className="todo-input"
      />
      <button onClick={addItem} className="btn-add">
        Adicionar
      </button>
    </div>
  );
}

export default TodoItemCreator;
