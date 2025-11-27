import { useState, useMemo } from 'react';
import { useAppSelector } from '../redux/hooks';
import { MemberCard } from './MemberCard';
import { TaskForm } from './TaskForm';
import { StatusChart } from './StatusChart';
import { Status } from '../redux/slices/membersSlice';
import { Filter, ArrowUpDown } from 'lucide-react';

export function TeamLeadView() {
  const members = useAppSelector((state) => state.members.members);
  const [statusFilter, setStatusFilter] = useState<Status | 'All'>('All');
  const [sortByTasks, setSortByTasks] = useState(false);

  const statusCounts = useMemo(() => {
    return members.reduce(
      (acc, member) => {
        acc[member.status] = (acc[member.status] || 0) + 1;
        return acc;
      },
      {} as Record<Status, number>
    );
  }, [members]);

  const filteredAndSortedMembers = useMemo(() => {
    let filtered = members;

    if (statusFilter !== 'All') {
      filtered = members.filter((m) => m.status === statusFilter);
    }

    if (sortByTasks) {
      filtered = [...filtered].sort((a, b) => {
        const aActiveTasks = a.tasks.filter((t) => !t.completed).length;
        const bActiveTasks = b.tasks.filter((t) => !t.completed).length;
        return bActiveTasks - aActiveTasks;
      });
    }

    return filtered;
  }, [members, statusFilter, sortByTasks]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {(['Working', 'Meeting', 'Break', 'Offline'] as Status[]).map((status) => {
          const colors = {
            Working: 'from-green-500 to-emerald-600',
            Meeting: 'from-blue-500 to-indigo-600',
            Break: 'from-yellow-500 to-orange-600',
            Offline: 'from-gray-500 to-slate-600',
          };

          return (
            <div
              key={status}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{status}</p>
                  <p className="text-3xl text-gray-900 dark:text-white mt-1">
                    {statusCounts[status] || 0}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colors[status]} flex items-center justify-center`}
                >
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Chart */}
      <StatusChart statusCounts={statusCounts} />

      {/* Task Assignment Form */}
      <TaskForm />

      {/* Team Members List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-gray-900 dark:text-white">Team Members</h2>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as Status | 'All')}
                className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white"
              >
                <option value="All">All Status</option>
                <option value="Working">Working</option>
                <option value="Meeting">Meeting</option>
                <option value="Break">Break</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

            <button
              onClick={() => setSortByTasks(!sortByTasks)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                sortByTasks
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <ArrowUpDown className="w-4 h-4" />
              Sort by Tasks
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAndSortedMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>

        {filteredAndSortedMembers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No team members found with the selected filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
