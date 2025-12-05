import { useState } from 'react';
import { Home, Users, Calendar, Clock, DollarSign, UserCog, MessageSquare, MessageCircle } from 'lucide-react';
import Dashboard from './components/Dashboard';
import PatientManagement from './components/PatientManagement';
import AppointmentScheduler from './components/AppointmentScheduler';
import QueueManagement from './components/QueueManagement';
import Billing from './components/Billing';
import DoctorAllocation from './components/DoctorAllocation';
import NotificationCenter from './components/NotificationCenter';
import InternalChat from './components/InternalChat';

type View = 'dashboard' | 'patients' | 'appointments' | 'queue' | 'billing' | 'doctors' | 'notifications' | 'chat';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const navigation = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: Home },
    { id: 'patients' as View, label: 'Patients', icon: Users },
    { id: 'appointments' as View, label: 'Appointments', icon: Calendar },
    { id: 'queue' as View, label: 'Queue', icon: Clock },
    { id: 'billing' as View, label: 'Billing', icon: DollarSign },
    { id: 'doctors' as View, label: 'Doctors', icon: UserCog },
    { id: 'notifications' as View, label: 'Messages', icon: MessageSquare },
    { id: 'chat' as View, label: 'Internal Chat', icon: MessageCircle },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <PatientManagement />;
      case 'appointments':
        return <AppointmentScheduler />;
      case 'queue':
        return <QueueManagement />;
      case 'billing':
        return <Billing />;
      case 'doctors':
        return <DoctorAllocation />;
      case 'notifications':
        return <NotificationCenter />;
      case 'chat':
        return <InternalChat />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #F6FBFF 0%, #FFFFFF 65%)' }}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900">HealthCare Receptionist</h1>
              <p className="text-gray-500 text-sm mt-1">Multi-Clinic Management System</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-900">Sarah Johnson</p>
                <p className="text-xs text-gray-500">Receptionist • Clinic A</p>
              </div>
              <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white">
                SJ
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/60 backdrop-blur-xl border-b border-gray-100 sticky top-[89px] z-40">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto py-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap min-h-[44px] ${
                    isActive
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {renderView()}
      </main>
    </div>
  );
}
