import { useRecoilState } from 'recoil';
import { todoListFilterState } from '../state/atoms';

function TodoListFilters() {
  const [filter, setFilter] = useRecoilState(todoListFilterState);

  const updateFilter = (newFilter) => {
    setFilter(newFilter);
  };

  return (
    <div className="filters">
      <button
        onClick={() => updateFilter('todas')}
        className={`filter-btn ${filter === 'todas' ? 'active' : ''}`}
      >
        Todas
      </button>
      <button
        onClick={() => updateFilter('ativas')}
        className={`filter-btn ${filter === 'ativas' ? 'active' : ''}`}
      >
        Ativas
      </button>
      <button
        onClick={() => updateFilter('concluidas')}
        className={`filter-btn ${filter === 'concluidas' ? 'active' : ''}`}
      >
        Concluídas
      </button>
    </div>
  );
}

export default TodoListFilters;
