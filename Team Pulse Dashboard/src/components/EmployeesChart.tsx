import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';

export function EmployeesChart() {
  const data = [
    { month: '0 Jan', value: 200 },
    { month: '31 Jan', value: 180 },
    { month: '22 Feb', value: 250 },
    { month: '15 Mar', value: 220 },
    { month: '06 Apr', value: 280 },
    { month: '28 Apr', value: 270 },
    { month: '17 May', value: 240 },
    { month: '08 Jun', value: 260 },
    { month: '29 Jun', value: 230 },
    { month: '20 Jul', value: 250 },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-gray-900 mb-6">Employees Info</h3>
      
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="0" stroke="#f0f0f0" vertical={false} />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#999' }}
          />
          <YAxis hide />
          <Line
            type="monotone"
            dataKey="value"
            stroke="url(#colorGradient)"
            strokeWidth={3}
            dot={false}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff6b9d" />
              <stop offset="50%" stopColor="#ffa06b" />
              <stop offset="100%" stopColor="#ffc96b" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
