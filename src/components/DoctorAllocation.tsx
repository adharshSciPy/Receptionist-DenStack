import { useState } from 'react';
import { Users, MapPin, Clock, Activity, User, RefreshCw } from 'lucide-react';

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  status: 'available' | 'busy' | 'break';
  currentPatient?: string;
  room?: string;
  nextAvailable?: string;
};

type Room = {
  id: string;
  name: string;
  status: 'vacant' | 'occupied' | 'cleaning';
  occupiedBy?: string;
  patient?: string;
};

export default function DoctorAllocation() {
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: 'D001',
      name: 'Dr. Amit Sharma',
      specialty: 'General Physician',
      status: 'busy',
      currentPatient: 'Rahul Verma',
      room: 'Room 101',
      nextAvailable: '2:30 PM'
    },
    {
      id: 'D002',
      name: 'Dr. Priya Patel',
      specialty: 'Pediatrician',
      status: 'available',
      room: 'Room 102'
    },
    {
      id: 'D003',
      name: 'Dr. Rajesh Kumar',
      specialty: 'Cardiologist',
      status: 'busy',
      currentPatient: 'Amit Patel',
      room: 'Room 103',
      nextAvailable: '3:00 PM'
    },
    {
      id: 'D004',
      name: 'Dr. Meera Singh',
      specialty: 'Dermatologist',
      status: 'break',
      room: 'Room 104',
      nextAvailable: '3:30 PM'
    },
  ]);

  const [rooms, setRooms] = useState<Room[]>([
    { id: 'R101', name: 'Room 101', status: 'occupied', occupiedBy: 'Dr. Amit Sharma', patient: 'Rahul Verma' },
    { id: 'R102', name: 'Room 102', status: 'vacant', occupiedBy: 'Dr. Priya Patel' },
    { id: 'R103', name: 'Room 103', status: 'occupied', occupiedBy: 'Dr. Rajesh Kumar', patient: 'Amit Patel' },
    { id: 'R104', name: 'Room 104', status: 'vacant', occupiedBy: 'Dr. Meera Singh' },
    { id: 'R105', name: 'Room 105', status: 'vacant' },
    { id: 'R106', name: 'Room 106', status: 'cleaning' },
  ]);

  const waitingPatients = [
    { id: 'P001', name: 'Priya Sharma', assignedTo: 'Dr. Priya Patel' },
    { id: 'P002', name: 'Sneha Reddy', assignedTo: 'Dr. Meera Singh' },
    { id: 'P003', name: 'Vikram Singh', assignedTo: 'Dr. Priya Patel' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
      case 'vacant':
        return 'bg-green-500';
      case 'busy':
      case 'occupied':
        return 'bg-red-500';
      case 'break':
      case 'cleaning':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'available':
      case 'vacant':
        return 'bg-green-50 border-green-200';
      case 'busy':
      case 'occupied':
        return 'bg-red-50 border-red-200';
      case 'break':
      case 'cleaning':
        return 'bg-orange-50 border-orange-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Doctor Allocation & Room Management</h2>
        <p className="text-gray-500 mt-1">Manage doctor availability and room assignments</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Available Doctors</p>
          <p className="text-gray-900">{doctors.filter(d => d.status === 'available').length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6 text-red-600" />
            </div>
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Busy Doctors</p>
          <p className="text-gray-900">{doctors.filter(d => d.status === 'busy').length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Vacant Rooms</p>
          <p className="text-gray-900">{rooms.filter(r => r.status === 'vacant').length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Waiting Patients</p>
          <p className="text-gray-900">{waitingPatients.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Doctors */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
            <h3 className="text-white flex items-center gap-2">
              <Users className="w-5 h-5" />
              Doctors ({doctors.length})
            </h3>
          </div>
          <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className={`p-5 rounded-xl border-2 ${getStatusBg(doctor.status)} hover:shadow-lg transition-all`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-900">{doctor.name}</p>
                        <p className="text-sm text-gray-500">{doctor.specialty}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(doctor.status)}`}></div>
                        <span className="text-xs text-gray-600 capitalize">{doctor.status}</span>
                      </div>
                    </div>

                    {doctor.room && (
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{doctor.room}</span>
                      </div>
                    )}

                    {doctor.currentPatient && (
                      <div className="flex items-center gap-2 mb-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Currently with: {doctor.currentPatient}</span>
                      </div>
                    )}

                    {doctor.nextAvailable && doctor.status !== 'available' && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Next available: {doctor.nextAvailable}</span>
                      </div>
                    )}

                    {doctor.status === 'available' && (
                      <div className="mt-3 flex gap-2">
                        <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors text-sm min-h-[44px]">
                          Assign Patient
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rooms */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6">
            <h3 className="text-white flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Rooms ({rooms.length})
            </h3>
          </div>
          <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
            {rooms.map((room) => (
              <div
                key={room.id}
                className={`p-5 rounded-xl border-2 ${getStatusBg(room.status)} hover:shadow-lg transition-all`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-gray-900">{room.name}</p>
                    <p className="text-sm text-gray-500 mt-1">ID: {room.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(room.status)}`}></div>
                    <span className="text-xs text-gray-600 capitalize">{room.status}</span>
                  </div>
                </div>

                {room.occupiedBy && (
                  <div className="mb-2">
                    <p className="text-xs text-gray-500">Assigned to</p>
                    <p className="text-sm text-gray-900">{room.occupiedBy}</p>
                  </div>
                )}

                {room.patient && (
                  <div className="mb-2">
                    <p className="text-xs text-gray-500">Current Patient</p>
                    <p className="text-sm text-gray-900">{room.patient}</p>
                  </div>
                )}

                {room.status === 'vacant' && (
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors text-sm min-h-[44px]">
                      Assign
                    </button>
                  </div>
                )}

                {room.status === 'cleaning' && (
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors text-sm min-h-[44px] flex items-center justify-center gap-2">
                      <RefreshCw className="w-4 h-4" />
                      Cleaning
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Waiting Patients */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6">
          <h3 className="text-white flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Waiting for Room Assignment ({waitingPatients.length})
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {waitingPatients.map((patient) => (
              <div
                key={patient.id}
                className="p-5 rounded-xl border-2 border-orange-200 bg-orange-50 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-gray-900">{patient.name}</p>
                    <p className="text-sm text-gray-500">{patient.id}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="text-xs text-gray-500">Assigned Doctor</p>
                  <p className="text-sm text-gray-900">{patient.assignedTo}</p>
                </div>
                <button className="w-full px-4 py-2.5 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors text-sm min-h-[44px]">
                  Assign Room
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Room Layout Grid */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-4">Room Layout</h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {rooms.map((room) => (
            <button
              key={room.id}
              className={`aspect-square rounded-2xl border-2 ${getStatusBg(room.status)} hover:shadow-lg transition-all flex flex-col items-center justify-center p-4`}
            >
              <MapPin className={`w-8 h-8 mb-2 ${
                room.status === 'vacant' ? 'text-green-600' :
                room.status === 'occupied' ? 'text-red-600' :
                'text-orange-600'
              }`} />
              <p className="text-sm text-gray-900 mb-1">{room.name}</p>
              <div className={`w-2 h-2 rounded-full ${getStatusColor(room.status)}`}></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
