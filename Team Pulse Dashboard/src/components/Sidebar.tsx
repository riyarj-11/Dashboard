import { 
  Home, 
  FolderKanban, 
  Ticket, 
  Users, 
  UsersRound, 
  Wallet, 
  DollarSign, 
  Smartphone, 
  FileText, 
  Layout,
  ChevronDown,
  ClipboardList
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleDarkMode, toggleRTL } from '../redux/slices/themeSlice';

export function Sidebar() {
  const dispatch = useAppDispatch();
  const { darkMode, rtlMode } = useAppSelector((state) => state.theme);

  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: FolderKanban, label: 'Projects', hasDropdown: true },
    { icon: Ticket, label: 'Tickets', hasDropdown: true },
    { icon: Users, label: 'Our Clients' },
    { icon: UsersRound, label: 'Employees' },
    { icon: Wallet, label: 'Accounts' },
    { icon: DollarSign, label: 'Payroll', hasDropdown: true },
    { icon: Smartphone, label: 'App' },
    { icon: FileText, label: 'Other Pages' },
    { icon: Layout, label: 'UI Components' },
  ];

  return (
    <div className="w-[165px] bg-[#4a4e8f] h-screen flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <ClipboardList className="w-5 h-5 text-[#4a4e8f]" />
        </div>
        <span className="text-white">My-Task</span>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md mb-1 text-sm transition-colors ${
              item.active
                ? 'bg-white/10 text-white'
                : 'text-white/70 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </div>
            {item.hasDropdown && <ChevronDown className="w-3 h-3" />}
          </button>
        ))}
      </nav>

      {/* Bottom Toggles */}
      <div className="px-4 pb-6 space-y-2">
        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="w-full flex items-center gap-2 text-white/70 text-xs"
        >
          <div className={`w-8 h-4 rounded-full relative transition-colors ${
            darkMode ? 'bg-blue-500' : 'bg-white/20'
          }`}>
            <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-transform ${
              darkMode ? 'translate-x-4' : 'translate-x-0.5'
            }`} />
          </div>
          <span>Enable Dark Mode!</span>
        </button>
        
        <button
          onClick={() => dispatch(toggleRTL())}
          className="w-full flex items-center gap-2 text-white/70 text-xs"
        >
          <div className={`w-8 h-4 rounded-full relative transition-colors ${
            rtlMode ? 'bg-blue-500' : 'bg-white/20'
          }`}>
            <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-transform ${
              rtlMode ? 'translate-x-4' : 'translate-x-0.5'
            }`} />
          </div>
          <span>Enable RTL Mode!</span>
        </button>
      </div>
    </div>
  );
}
