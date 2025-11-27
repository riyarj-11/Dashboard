import { ClipboardList } from 'lucide-react';

export function ApplicationsCard() {
  return (
    <div className="bg-gradient-to-br from-[#5b5f9f] to-[#4a4e8f] rounded-lg p-6 text-white relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
            <ClipboardList className="w-6 h-6 text-white" />
          </div>
          <div className="text-4xl mb-1">1546</div>
          <div className="text-sm text-white/80">Applications</div>
        </div>
        
        {/* Illustration placeholder */}
        <div className="absolute right-4 top-4">
          <div className="w-20 h-20 relative">
            <div className="w-12 h-12 bg-yellow-400 rounded-full absolute top-0 right-0" />
            <div className="w-8 h-8 bg-blue-400 rounded-full absolute bottom-0 left-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
