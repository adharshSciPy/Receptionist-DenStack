import { Users, Calendar, Clock, DollarSign, Plus, MessageSquare, TrendingUp, Activity } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Dashboard() {
  const stats = [
    { label: "Today's Appointments", value: 47, change: '+12%', icon: Calendar, color: 'blue' },
    { label: 'In Queue', value: 8, change: 'Live', icon: Clock, color: 'orange' },
    { label: 'Completed Today', value: 32, change: '+8%', icon: Activity, color: 'green' },
    { label: "Today's Revenue", value: '₹24,850', change: '+18%', icon: DollarSign, color: 'purple' },
  ];

  const appointmentBreakdown = [
    { status: 'Scheduled', count: 15, color: '#3B82F6' },
    { status: 'Walk-ins', count: 12, color: '#06B6D4' },
    { status: 'Completed', count: 32, color: '#10B981' },
    { status: 'Cancelled', count: 3, color: '#EF4444' },
  ];

  const dailyFootfall = [
    { time: '9 AM', patients: 5 },
    { time: '10 AM', patients: 8 },
    { time: '11 AM', patients: 12 },
    { time: '12 PM', patients: 9 },
    { time: '1 PM', patients: 4 },
    { time: '2 PM', patients: 7 },
    { time: '3 PM', patients: 10 },
    { time: '4 PM', patients: 6 },
  ];

  const patientTypes = [
    { name: 'New Patients', value: 18, color: '#3B82F6' },
    { name: 'Returning', value: 29, color: '#06B6D4' },
  ];

  const revenueData = [
    { category: 'Consultation', amount: 15000 },
    { category: 'Procedures', amount: 6500 },
    { category: 'Lab Tests', amount: 2850 },
    { category: 'Medicine', amount: 500 },
  ];

  const doctors = [
    { name: 'Dr. Amit Sharma', specialty: 'General Physician', status: 'online', patients: 12, nextSlot: '2:30 PM' },
    { name: 'Dr. Priya Patel', specialty: 'Pediatrician', status: 'busy', patients: 8, nextSlot: '3:00 PM' },
    { name: 'Dr. Rajesh Kumar', specialty: 'Cardiologist', status: 'online', patients: 5, nextSlot: '2:15 PM' },
    { name: 'Dr. Meera Singh', specialty: 'Dermatologist', status: 'break', patients: 3, nextSlot: '3:30 PM' },
  ];

  const quickActions = [
    { label: 'Add Patient', icon: Plus, color: 'blue' },
    { label: 'Book Appointment', icon: Calendar, color: 'cyan' },
    { label: 'Collect Payment', icon: DollarSign, color: 'green' },
    { label: 'Send WhatsApp', icon: MessageSquare, color: 'purple' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'break': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
        <h2 className="text-white mb-2">Good Afternoon, Sarah 👋</h2>
        <p className="text-blue-50 text-lg">You have 8 patients waiting and 15 upcoming appointments today</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-full bg-${stat.color}-100 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <span className={`text-xs px-2 py-1 rounded-full bg-${stat.color}-50 text-${stat.color}-600`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className={`flex flex-col items-center gap-3 p-6 rounded-xl bg-gradient-to-br from-${action.color}-50 to-${action.color}-100 hover:shadow-lg transition-all duration-200 min-h-[120px] justify-center`}
              >
                <div className={`w-14 h-14 rounded-full bg-${action.color}-500 flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <span className={`text-sm text-${action.color}-900`}>{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments Breakdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Today's Appointments</h3>
          <div className="space-y-3">
            {appointmentBreakdown.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-700">{item.status}</span>
                </div>
                <span className="text-gray-900">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Types */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Patient Distribution</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={patientTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {patientTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Footfall Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Daily Footfall
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyFootfall}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-500" />
            Revenue Breakdown
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="category" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Bar dataKey="amount" fill="#10B981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Doctor Availability */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-4">Doctor Availability</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {doctors.map((doctor, index) => (
            <div key={index} className="p-5 rounded-xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white">
                  {doctor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(doctor.status)}`}></div>
                  <span className="text-xs text-gray-500 capitalize">{doctor.status}</span>
                </div>
              </div>
              <p className="text-gray-900 text-sm mb-1">{doctor.name}</p>
              <p className="text-xs text-gray-500 mb-3">{doctor.specialty}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">{doctor.patients} patients</span>
                <span className="text-blue-600">Next: {doctor.nextSlot}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
