import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { updateMemberStatus } from '../redux/slices/membersSlice';
import { StatusSelector } from './StatusSelector';
import { TaskList } from './TaskList';
import { CheckCircle2, Clock } from 'lucide-react';

export function TeamMemberView() {
  const dispatch = useAppDispatch();
  const { currentUserId } = useAppSelector((state) => state.role);
  const currentUser = useAppSelector((state) =>
    state.members.members.find((m) => m.id === currentUserId)
  );

  if (!currentUser) {
    return <div>User not found</div>;
  }

  const handleStatusChange = (status: any) => {
    dispatch(updateMemberStatus({ memberId: currentUser.id, status }));
  };

  const activeTasks = currentUser.tasks.filter((t) => !t.completed);
  const completedTasks = currentUser.tasks.filter((t) => t.completed);

  return (
    <div className="space-y-6">
      {/* User Info Card */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.photo}
            alt={currentUser.name}
            className="w-16 h-16 rounded-full border-4 border-white/20"
          />
          <div>
            <h2 className="text-2xl">{currentUser.name}</h2>
            <p className="text-blue-100">{currentUser.email}</p>
          </div>
        </div>
      </div>

      {/* Status Selector */}
      <StatusSelector
        currentStatus={currentUser.status}
        onStatusChange={handleStatusChange}
      />

      {/* Task Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
              <p className="text-3xl text-gray-900 dark:text-white mt-1">
                {currentUser.tasks.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
              <p className="text-3xl text-gray-900 dark:text-white mt-1">
                {activeTasks.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-3xl text-gray-900 dark:text-white mt-1">
                {completedTasks.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Tasks */}
      {activeTasks.length > 0 && (
        <div>
          <h3 className="text-gray-900 dark:text-white mb-4">Active Tasks</h3>
          <TaskList tasks={activeTasks} memberId={currentUser.id} />
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div>
          <h3 className="text-gray-900 dark:text-white mb-4">Completed Tasks</h3>
          <TaskList tasks={completedTasks} memberId={currentUser.id} />
        </div>
      )}

      {/* No Tasks Message */}
      {currentUser.tasks.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <CheckCircle2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-gray-900 dark:text-white mb-2">No Tasks Yet</h3>
          <p className="text-gray-500 dark:text-gray-400">
            You don't have any tasks assigned. Check back later!
          </p>
        </div>
      )}
    </div>
  );
}
