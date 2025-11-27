import { Status } from '../redux/slices/membersSlice';
import { Briefcase, Coffee, Users, Power } from 'lucide-react';

interface StatusSelectorProps {
  currentStatus: Status;
  onStatusChange: (status: Status) => void;
}

const statusOptions: { value: Status; label: string; icon: React.ReactNode; color: string }[] = [
  {
    value: 'Working',
    label: 'Working',
    icon: <Briefcase className="w-5 h-5" />,
    color: 'bg-green-500 hover:bg-green-600',
  },
  {
    value: 'Break',
    label: 'Break',
    icon: <Coffee className="w-5 h-5" />,
    color: 'bg-yellow-500 hover:bg-yellow-600',
  },
  {
    value: 'Meeting',
    label: 'Meeting',
    icon: <Users className="w-5 h-5" />,
    color: 'bg-blue-500 hover:bg-blue-600',
  },
  {
    value: 'Offline',
    label: 'Offline',
    icon: <Power className="w-5 h-5" />,
    color: 'bg-gray-500 hover:bg-gray-600',
  },
];

export function StatusSelector({ currentStatus, onStatusChange }: StatusSelectorProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-gray-900 dark:text-white mb-4">Update Your Status</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {statusOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onStatusChange(option.value)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-white transition-all ${
              currentStatus === option.value
                ? `${option.color} ring-4 ring-opacity-30 ring-current scale-105`
                : `${option.color} opacity-60`
            }`}
          >
            {option.icon}
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
