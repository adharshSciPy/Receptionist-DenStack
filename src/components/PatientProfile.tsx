import { ArrowLeft, User, Phone, Mail, MapPin, Droplet, AlertCircle, FileText, DollarSign, Paperclip, Calendar, Activity } from 'lucide-react';

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  allergies: string[];
  lastVisit: string;
  pendingDues: number;
};

type Props = {
  patient: Patient;
  onBack: () => void;
};

export default function PatientProfile({ patient, onBack }: Props) {
  const visitHistory = [
    { date: '2024-11-28', doctor: 'Dr. Amit Sharma', diagnosis: 'Common Cold', prescription: 'Paracetamol 500mg', amount: 500 },
    { date: '2024-10-15', doctor: 'Dr. Priya Patel', diagnosis: 'Routine Checkup', prescription: 'Multivitamins', amount: 800 },
    { date: '2024-09-05', doctor: 'Dr. Rajesh Kumar', diagnosis: 'High BP Monitoring', prescription: 'Amlodipine 5mg', amount: 1200 },
  ];

  const labResults = [
    { test: 'Complete Blood Count', date: '2024-11-28', status: 'Normal', file: 'CBC_Report.pdf' },
    { test: 'Lipid Profile', date: '2024-10-15', status: 'Borderline', file: 'Lipid_Report.pdf' },
  ];

  const invoices = [
    { id: 'INV-001', date: '2024-11-28', amount: 500, status: 'Paid' },
    { id: 'INV-002', date: '2024-10-15', amount: 800, status: 'Paid' },
    { id: 'INV-003', date: '2024-09-05', amount: 1200, status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors min-h-[44px]"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Patient List
      </button>

      {/* Patient Header Card */}
      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-white border-4 border-white/30">
            <User className="w-12 h-12" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-white">{patient.name}</h2>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-xl rounded-full text-sm border border-white/30">
                {patient.id}
              </span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
              <div>
                <p className="text-blue-100 text-sm">Age / Gender</p>
                <p className="text-white mt-1">{patient.age} years / {patient.gender}</p>
              </div>
              <div>
                <p className="text-blue-100 text-sm">Blood Group</p>
                <p className="text-white mt-1">{patient.bloodGroup}</p>
              </div>
              <div>
                <p className="text-blue-100 text-sm">Last Visit</p>
                <p className="text-white mt-1">{new Date(patient.lastVisit).toLocaleDateString('en-IN')}</p>
              </div>
              <div>
                <p className="text-blue-100 text-sm">Pending Dues</p>
                <p className="text-white mt-1">
                  {patient.pendingDues > 0 ? `₹${patient.pendingDues}` : 'Clear'}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button className="px-6 py-3 bg-white text-blue-600 rounded-full hover:bg-blue-50 transition-colors shadow-lg min-h-[44px]">
              Book Appointment
            </button>
            <button className="px-6 py-3 bg-white/20 backdrop-blur-xl text-white rounded-full hover:bg-white/30 transition-colors border border-white/30 min-h-[44px]">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Information */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-gray-900 mt-0.5">{patient.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-gray-900 mt-0.5">{patient.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-gray-900 mt-0.5">{patient.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Information */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Medical Information</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Droplet className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Blood Group</p>
                <p className="text-gray-900 mt-0.5">{patient.bloodGroup}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Allergies</p>
                {patient.allergies.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {patient.allergies.map((allergy, index) => (
                      <span key={index} className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
                        {allergy}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-900 mt-0.5">None reported</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
              <span className="text-sm text-gray-600">Total Visits</span>
              <span className="text-blue-600">{visitHistory.length}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <span className="text-sm text-gray-600">Total Spent</span>
              <span className="text-green-600">₹{visitHistory.reduce((sum, v) => sum + v.amount, 0)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
              <span className="text-sm text-gray-600">Lab Tests</span>
              <span className="text-purple-600">{labResults.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visit History */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-500" />
          Visit History
        </h3>
        <div className="space-y-4">
          {visitHistory.map((visit, index) => (
            <div key={index} className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">{visit.diagnosis}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{visit.doctor}</p>
                  </div>
                  <span className="text-sm text-gray-500">{new Date(visit.date).toLocaleDateString('en-IN')}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="text-gray-500">Prescription:</span> {visit.prescription}
                </p>
                <span className="text-sm text-green-600">₹{visit.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lab Results */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-500" />
            Lab Results
          </h3>
          <div className="space-y-3">
            {labResults.map((lab, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <p className="text-gray-900">{lab.test}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{new Date(lab.date).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    lab.status === 'Normal' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {lab.status}
                  </span>
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Paperclip className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invoices */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-500" />
            Invoices & Payments
          </h3>
          <div className="space-y-3">
            {invoices.map((invoice, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <p className="text-gray-900">{invoice.id}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{new Date(invoice.date).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-gray-900">₹{invoice.amount}</p>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    invoice.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {invoice.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
