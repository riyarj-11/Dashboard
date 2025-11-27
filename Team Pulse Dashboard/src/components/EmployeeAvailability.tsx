import { CheckSquare, Clock, XCircle, FileText } from 'lucide-react';

export function EmployeeAvailability() {
  const stats = [
    { icon: CheckSquare, label: 'Attendance', value: '400', color: 'text-gray-700' },
    { icon: Clock, label: 'Late Coming', value: '17', color: 'text-gray-700' },
    { icon: XCircle, label: 'Absent', value: '', color: 'text-gray-700' },
    { icon: FileText, label: 'Leave Apply', value: '', color: 'text-gray-700' },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-gray-900 mb-6">Employees Availability</h3>
      
      <div className="grid grid-cols-2 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
            <div className="text-gray-900 mb-1">{stat.label}</div>
            {stat.value && <div className="text-gray-500 text-sm">{stat.value}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
