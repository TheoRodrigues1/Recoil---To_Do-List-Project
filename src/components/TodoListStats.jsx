import { useRecoilValue } from 'recoil';
import { todoListStatsState } from '../state/selectors';

function TodoListStats() {
  const { totalNum, totalCompletedNum, totalUncompletedNum, percentCompleted } =
    useRecoilValue(todoListStatsState);

  const formattedPercentCompleted = Math.round(percentCompleted);

  return (
    <div className="stats">
      <h3>Estatísticas</h3>
      <ul>
        <li>Total de tarefas: {totalNum}</li>
        <li>Tarefas concluídas: {totalCompletedNum}</li>
        <li>Tarefas ativas: {totalUncompletedNum}</li>
        <li>Progresso: {formattedPercentCompleted}%</li>
      </ul>
    </div>
  );
}

export default TodoListStats;
