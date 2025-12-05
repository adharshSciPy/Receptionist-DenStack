import { useState } from 'react';
import { Search, Filter, Plus, Eye, Calendar, FileText, DollarSign, User, Phone, Mail, MapPin, Clock, AlertCircle } from 'lucide-react';
import PatientProfile from './PatientProfile';

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  lastVisit: string;
  status: string;
  pendingDues: number;
  address: string;
  bloodGroup: string;
  allergies: string[];
};

export default function PatientManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const patients: Patient[] = [
    {
      id: 'PT001',
      name: 'Rahul Verma',
      age: 32,
      gender: 'Male',
      phone: '+91 98765 43210',
      email: 'rahul.v@email.com',
      lastVisit: '2024-11-28',
      status: 'active',
      pendingDues: 0,
      address: '123 MG Road, Bangalore',
      bloodGroup: 'O+',
      allergies: ['Penicillin']
    },
    {
      id: 'PT002',
      name: 'Priya Sharma',
      age: 28,
      gender: 'Female',
      phone: '+91 98765 43211',
      email: 'priya.s@email.com',
      lastVisit: '2024-11-30',
      status: 'active',
      pendingDues: 500,
      address: '456 Park Street, Mumbai',
      bloodGroup: 'A+',
      allergies: []
    },
    {
      id: 'PT003',
      name: 'Amit Patel',
      age: 45,
      gender: 'Male',
      phone: '+91 98765 43212',
      email: 'amit.p@email.com',
      lastVisit: '2024-11-25',
      status: 'active',
      pendingDues: 1200,
      address: '789 Ring Road, Ahmedabad',
      bloodGroup: 'B+',
      allergies: ['Aspirin', 'Sulfa drugs']
    },
    {
      id: 'PT004',
      name: 'Sneha Reddy',
      age: 35,
      gender: 'Female',
      phone: '+91 98765 43213',
      email: 'sneha.r@email.com',
      lastVisit: '2024-12-01',
      status: 'new',
      pendingDues: 0,
      address: '321 Lake View, Hyderabad',
      bloodGroup: 'AB+',
      allergies: []
    },
    {
      id: 'PT005',
      name: 'Vikram Singh',
      age: 52,
      gender: 'Male',
      phone: '+91 98765 43214',
      email: 'vikram.s@email.com',
      lastVisit: '2024-11-20',
      status: 'inactive',
      pendingDues: 0,
      address: '654 Civil Lines, Delhi',
      bloodGroup: 'O-',
      allergies: ['Latex']
    },
    {
      id: 'PT006',
      name: 'Anjali Mehta',
      age: 41,
      gender: 'Female',
      phone: '+91 98765 43215',
      email: 'anjali.m@email.com',
      lastVisit: '2024-11-29',
      status: 'active',
      pendingDues: 800,
      address: '987 Station Road, Pune',
      bloodGroup: 'A-',
      allergies: []
    },
  ];

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery);
    
    const matchesFilter = filterStatus === 'all' || patient.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  if (selectedPatient) {
    return <PatientProfile patient={selectedPatient} onBack={() => setSelectedPatient(null)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Patient Directory</h2>
          <p className="text-gray-500 mt-1">{patients.length} total patients</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 min-h-[44px]">
          <Plus className="w-5 h-5" />
          Add New Patient
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, phone, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[44px]"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 overflow-x-auto">
            {['all', 'active', 'new', 'inactive'].map((filter) => (
              <button
                key={filter}
                onClick={() => setFilterStatus(filter)}
                className={`px-5 py-3 rounded-full whitespace-nowrap transition-all min-h-[44px] ${
                  filterStatus === filter
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Patient List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Patient ID</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Name</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Age/Gender</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Contact</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Last Visit</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Status</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Pending Dues</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient, index) => (
                <tr key={patient.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                  <td className="px-6 py-4">
                    <span className="text-sm text-blue-600">{patient.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-gray-900">{patient.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{patient.age} / {patient.gender}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="text-gray-900">{patient.phone}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{patient.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{new Date(patient.lastVisit).toLocaleDateString('en-IN')}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs ${
                      patient.status === 'active' ? 'bg-green-100 text-green-700' :
                      patient.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {patient.pendingDues > 0 ? (
                      <span className="text-sm text-red-600">₹{patient.pendingDues}</span>
                    ) : (
                      <span className="text-sm text-green-600">Clear</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedPatient(patient)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Profile"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Book Appointment">
                        <Calendar className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="View History">
                        <FileText className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors" title="Billing">
                        <DollarSign className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredPatients.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
          <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No patients found matching your search</p>
        </div>
      )}
    </div>
  );
}
