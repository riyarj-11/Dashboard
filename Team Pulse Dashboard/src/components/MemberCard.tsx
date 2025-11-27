import { Member } from '../redux/slices/membersSlice';
import { Clock } from 'lucide-react';

interface MemberCardProps {
  member: Member;
}

const statusColors = {
  Working: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  Break: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  Meeting: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  Offline: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
};

const statusDots = {
  Working: 'bg-green-500',
  Break: 'bg-yellow-500',
  Meeting: 'bg-blue-500',
  Offline: 'bg-gray-400',
};

export function MemberCard({ member }: MemberCardProps) {
  const activeTasks = member.tasks.filter((t) => !t.completed).length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="relative">
          <img
            src={member.photo}
            alt={member.name}
            className="w-14 h-14 rounded-full object-cover"
          />
          <div
            className={`absolute -bottom-1 -right-1 w-4 h-4 ${
              statusDots[member.status]
            } rounded-full border-2 border-white dark:border-gray-800`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 dark:text-white truncate">{member.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {member.email}
          </p>

          <div className="flex items-center gap-2 mt-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs ${
                statusColors[member.status]
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusDots[member.status]}`} />
              {member.status}
            </span>

            {activeTasks > 0 && (
              <span className="inline-flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                <Clock className="w-3 h-3" />
                {activeTasks} active {activeTasks === 1 ? 'task' : 'tasks'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
