import { Search, Bell } from 'lucide-react';
import avatarImage from 'figma:asset/dc45dbf09e97efa77e50cb81804cceb6d2d94105.png';

export function Header() {
  const groupAvatars = [
    'https://randomuser.me/api/portraits/women/1.jpg',
    'https://randomuser.me/api/portraits/men/2.jpg',
    'https://randomuser.me/api/portraits/women/3.jpg',
    'https://randomuser.me/api/portraits/men/4.jpg',
    'https://randomuser.me/api/portraits/women/5.jpg',
  ];

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-md text-sm text-gray-600 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Center - Group Avatars */}
      <div className="flex items-center gap-2">
        <Bell className="w-5 h-5 text-gray-600" />
        <div className="flex items-center -space-x-2 ml-2">
          {groupAvatars.map((avatar, index) => (
            <img
              key={index}
              src={avatar}
              alt=""
              className="w-8 h-8 rounded-full border-2 border-white"
            />
          ))}
          <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
            +5
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3 ml-6">
        <div className="text-right">
          <div className="text-sm text-gray-900">Dylan Hunter</div>
          <div className="text-xs text-gray-500">Admin Profile</div>
        </div>
        <img
          src="https://randomuser.me/api/portraits/men/10.jpg"
          alt="Dylan Hunter"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  );
}
