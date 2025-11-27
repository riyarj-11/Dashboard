import { Clock } from 'lucide-react';

export function UpcomingInterviews() {
  const interviews = [
    {
      name: 'Natalie Gibson',
      position: 'UX/UI Designer',
      time: '1:30 - 1:30',
      avatar: 'https://randomuser.me/api/portraits/women/6.jpg',
    },
    {
      name: 'Peter Piperp',
      position: '',
      time: '9:00 - 1:30',
      avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-gray-900 mb-4">Upcoming Interviews</h3>
      
      <div className="space-y-3">
        {interviews.map((interview, index) => (
          <div key={index} className="flex items-center gap-3">
            <img
              src={interview.avatar}
              alt={interview.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <div className="text-sm text-gray-900">{interview.name}</div>
              {interview.position && (
                <div className="text-xs text-gray-500">{interview.position}</div>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              <span>{interview.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
