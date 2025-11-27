import { Provider } from 'react-redux';
import { store } from './redux/store';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { EmployeesChart } from './components/EmployeesChart';
import { EmployeeAvailability } from './components/EmployeeAvailability';
import { TotalEmployees } from './components/TotalEmployees';
import { ApplicationsCard } from './components/ApplicationsCard';
import { StatsCards } from './components/StatsCards';
import { UpcomingInterviews } from './components/UpcomingInterviews';

function DashboardContent() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-[165px]">
        <Header />
        
        <main className="p-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column - Main Content */}
            <div className="col-span-8 space-y-6">
              <EmployeesChart />
              
              <div className="grid grid-cols-2 gap-6">
                <EmployeeAvailability />
                <TotalEmployees />
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="col-span-4 space-y-6">
              <ApplicationsCard />
              <StatsCards />
              <UpcomingInterviews />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <DashboardContent />
    </Provider>
  );
}
