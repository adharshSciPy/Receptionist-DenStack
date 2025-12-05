import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, User, FileText, Plus, X } from 'lucide-react';

type Appointment = {
  id: string;
  patientName: string;
  patientId: string;
  doctor: string;
  time: string;
  duration: number;
  type: 'new' | 'follow-up' | 'emergency' | 'procedure';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  reason: string;
};

export default function AppointmentScheduler() {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showBookingForm, setShowBookingForm] = useState(false);

  const appointments: Appointment[] = [
    {
      id: 'APT001',
      patientName: 'Rahul Verma',
      patientId: 'PT001',
      doctor: 'Dr. Amit Sharma',
      time: '09:00',
      duration: 30,
      type: 'follow-up',
      status: 'confirmed',
      reason: 'Follow-up checkup'
    },
    {
      id: 'APT002',
      patientName: 'Priya Sharma',
      patientId: 'PT002',
      doctor: 'Dr. Priya Patel',
      time: '09:30',
      duration: 45,
      type: 'new',
      status: 'scheduled',
      reason: 'Pediatric consultation'
    },
    {
      id: 'APT003',
      patientName: 'Amit Patel',
      patientId: 'PT003',
      doctor: 'Dr. Rajesh Kumar',
      time: '10:00',
      duration: 30,
      type: 'follow-up',
      status: 'confirmed',
      reason: 'BP monitoring'
    },
    {
      id: 'APT004',
      patientName: 'Sneha Reddy',
      patientId: 'PT004',
      doctor: 'Dr. Meera Singh',
      time: '10:30',
      duration: 60,
      type: 'procedure',
      status: 'scheduled',
      reason: 'Skin treatment'
    },
    {
      id: 'APT005',
      patientName: 'Emergency Patient',
      patientId: 'PT099',
      doctor: 'Dr. Amit Sharma',
      time: '11:00',
      duration: 30,
      type: 'emergency',
      status: 'confirmed',
      reason: 'Fever and chest pain'
    },
  ];

  const doctors = ['Dr. Amit Sharma', 'Dr. Priya Patel', 'Dr. Rajesh Kumar', 'Dr. Meera Singh'];
  const timeSlots = Array.from({ length: 18 }, (_, i) => {
    const hour = Math.floor(i / 2) + 9;
    const minute = i % 2 === 0 ? '00' : '30';
    return `${hour.toString().padStart(2, '0')}:${minute}`;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'new': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'follow-up': return 'bg-green-100 text-green-700 border-green-200';
      case 'emergency': return 'bg-red-100 text-red-700 border-red-200';
      case 'procedure': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'scheduled': return 'bg-blue-500';
      case 'completed': return 'bg-gray-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-gray-900">Appointment Scheduler</h2>
          <p className="text-gray-500 mt-1">{formatDate(selectedDate)}</p>
        </div>
        <button
          onClick={() => setShowBookingForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 min-h-[44px]"
        >
          <Plus className="w-5 h-5" />
          Book Appointment
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Date Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => changeDate(-1)}
              className="p-2.5 rounded-full hover:bg-gray-100 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="px-6 py-2.5 bg-gray-50 rounded-full">
              <span className="text-gray-900">{selectedDate.toLocaleDateString('en-IN')}</span>
            </div>
            <button
              onClick={() => changeDate(1)}
              className="p-2.5 rounded-full hover:bg-gray-100 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => setSelectedDate(new Date())}
              className="px-5 py-2.5 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors min-h-[44px]"
            >
              Today
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="flex gap-2">
            {(['day', 'week', 'month'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-5 py-2.5 rounded-full transition-all min-h-[44px] ${
                  viewMode === mode
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Appointment Type Legend */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-4">
          {[
            { type: 'new', label: 'New Patient' },
            { type: 'follow-up', label: 'Follow-up' },
            { type: 'emergency', label: 'Emergency' },
            { type: 'procedure', label: 'Procedure' },
          ].map((item) => (
            <div key={item.type} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded border ${getTypeColor(item.type)}`}></div>
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Doctor Headers */}
            <div className="grid grid-cols-5 border-b border-gray-100 bg-gray-50">
              <div className="p-4 border-r border-gray-100">
                <span className="text-sm text-gray-600">Time</span>
              </div>
              {doctors.map((doctor, index) => (
                <div key={index} className="p-4 border-r border-gray-100 last:border-r-0">
                  <p className="text-sm text-gray-900">{doctor}</p>
                  <p className="text-xs text-gray-500 mt-1">{doctor.split(' ')[2]}</p>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="divide-y divide-gray-100">
              {timeSlots.map((time, timeIndex) => (
                <div key={timeIndex} className="grid grid-cols-5 hover:bg-gray-50 transition-colors">
                  <div className="p-4 border-r border-gray-100 bg-gray-50">
                    <span className="text-sm text-gray-600">{time}</span>
                  </div>
                  {doctors.map((doctor, doctorIndex) => {
                    const appointment = appointments.find(
                      apt => apt.doctor === doctor && apt.time === time
                    );
                    return (
                      <div key={doctorIndex} className="p-2 border-r border-gray-100 last:border-r-0 min-h-[80px]">
                        {appointment && (
                          <div className={`p-3 rounded-xl border ${getTypeColor(appointment.type)} hover:shadow-md transition-all cursor-pointer`}>
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${getStatusColor(appointment.status)}`}></div>
                                <span className="text-xs">{appointment.patientName}</span>
                              </div>
                              <span className="text-xs text-gray-500">{appointment.duration}m</span>
                            </div>
                            <p className="text-xs text-gray-600 line-clamp-1">{appointment.reason}</p>
                            <div className="flex items-center gap-1 mt-2">
                              <span className="text-xs px-2 py-0.5 bg-white rounded-full">
                                {appointment.type.charAt(0).toUpperCase() + appointment.type.slice(1)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
              <h3 className="text-gray-900">Book New Appointment</h3>
              <button
                onClick={() => setShowBookingForm(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Patient Selection */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Patient</label>
                <input
                  type="text"
                  placeholder="Search patient by name or ID..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Doctor Selection */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Doctor</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select a doctor</option>
                  {doctors.map((doctor, index) => (
                    <option key={index}>{doctor}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Time</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Select time</option>
                    {timeSlots.map((time, index) => (
                      <option key={index}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Appointment Type */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Appointment Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['New Patient', 'Follow-up', 'Emergency', 'Procedure'].map((type, index) => (
                    <button
                      key={index}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-sm text-gray-700"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Reason for Visit</label>
                <textarea
                  rows={3}
                  placeholder="Describe the reason for appointment..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Additional Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Any special instructions..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors min-h-[44px]"
                >
                  Cancel
                </button>
                <button className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 min-h-[44px]">
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
