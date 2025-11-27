import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Status } from '../redux/slices/membersSlice';

interface StatusChartProps {
  statusCounts: Record<Status, number>;
}

const COLORS = {
  Working: '#10b981',
  Meeting: '#3b82f6',
  Break: '#f59e0b',
  Offline: '#6b7280',
};

export function StatusChart({ statusCounts }: StatusChartProps) {
  const data = Object.entries(statusCounts)
    .filter(([_, value]) => value > 0)
    .map(([status, count]) => ({
      name: status,
      value: count,
      color: COLORS[status as Status],
    }));

  if (data.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-gray-900 dark:text-white mb-4">Team Status Distribution</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
