import { Users, TrendingUp, BarChart3 } from 'lucide-react';

export function StatsCards() {
  const stats = [
    { 
      value: '246', 
      label: 'Interviewed',
      icon: Users,
      bgColor: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
    { 
      value: '101', 
      label: 'Hired',
      icon: TrendingUp,
      bgColor: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full ${stat.bgColor} flex items-center justify-center flex-shrink-0`}>
            <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
          </div>
          <div>
            <div className="text-2xl text-gray-900">{stat.value}</div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </div>
          <BarChart3 className="w-4 h-4 text-gray-400 ml-auto" />
        </div>
      ))}
    </div>
  );
}
