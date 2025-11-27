import { Task } from '../redux/slices/membersSlice';
import { useAppDispatch } from '../redux/hooks';
import { updateTaskProgress } from '../redux/slices/membersSlice';
import { Calendar, CheckCircle2, Minus, Plus } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  memberId: string;
}

export function TaskList({ tasks, memberId }: TaskListProps) {
  const dispatch = useAppDispatch();

  const handleProgressChange = (taskId: string, delta: number) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      dispatch(
        updateTaskProgress({
          memberId,
          taskId,
          progress: task.progress + delta,
        })
      );
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <CheckCircle2 className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
        <p className="text-gray-500 dark:text-gray-400">No tasks assigned yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`bg-white dark:bg-gray-800 rounded-lg border ${
            task.completed
              ? 'border-green-200 dark:border-green-900/30'
              : 'border-gray-200 dark:border-gray-700'
          } p-4`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h4
                className={`text-gray-900 dark:text-white mb-1 ${
                  task.completed ? 'line-through text-gray-400' : ''
                }`}
              >
                {task.title}
              </h4>
              <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
            </div>

            {task.completed && (
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Progress</span>
              <span className="text-gray-900 dark:text-white">{task.progress}%</span>
            </div>

            <div className="relative w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`absolute top-0 left-0 h-full rounded-full transition-all ${
                  task.completed
                    ? 'bg-green-500'
                    : 'bg-gradient-to-r from-blue-500 to-purple-600'
                }`}
                style={{ width: `${task.progress}%` }}
              />
            </div>

            {!task.completed && (
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => handleProgressChange(task.id, -10)}
                  disabled={task.progress === 0}
                  className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded text-gray-700 dark:text-gray-300 transition-colors"
                  aria-label="Decrease progress"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleProgressChange(task.id, 10)}
                  disabled={task.progress === 100}
                  className="p-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded text-white transition-colors"
                  aria-label="Increase progress"
                >
                  <Plus className="w-4 h-4" />
                </button>

                <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                  Click +/- to adjust progress by 10%
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
