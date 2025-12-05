import { useState } from 'react';
import { Plus, Trash2, DollarSign, Printer, Send, CreditCard, Smartphone, Wallet, Building2 } from 'lucide-react';

type BillingItem = {
  id: string;
  service: string;
  category: 'consultation' | 'procedure' | 'medicine' | 'lab';
  quantity: number;
  unitPrice: number;
};

export default function Billing() {
  const [items, setItems] = useState<BillingItem[]>([
    { id: '1', service: 'General Consultation', category: 'consultation', quantity: 1, unitPrice: 500 }
  ]);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi' | 'insurance'>('cash');

  const services = {
    consultation: [
      { name: 'General Consultation', price: 500 },
      { name: 'Specialist Consultation', price: 1000 },
      { name: 'Follow-up Visit', price: 300 },
    ],
    procedure: [
      { name: 'Minor Surgery', price: 5000 },
      { name: 'Dressing', price: 200 },
      { name: 'Injection', price: 150 },
    ],
    medicine: [
      { name: 'Paracetamol 500mg', price: 50 },
      { name: 'Amoxicillin 500mg', price: 120 },
      { name: 'Cough Syrup', price: 80 },
    ],
    lab: [
      { name: 'Complete Blood Count', price: 300 },
      { name: 'Lipid Profile', price: 600 },
      { name: 'Blood Sugar Test', price: 100 },
    ],
  };

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now().toString(), service: '', category: 'consultation', quantity: 1, unitPrice: 0 }
    ]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof BillingItem, value: any) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const tax = subtotal * 0.05; // 5% tax
  const discountAmount = subtotal * (discount / 100);
  const total = subtotal + tax - discountAmount;

  const paymentMethods = [
    { id: 'cash' as const, label: 'Cash', icon: Wallet, color: 'green' },
    { id: 'card' as const, label: 'Card', icon: CreditCard, color: 'blue' },
    { id: 'upi' as const, label: 'UPI', icon: Smartphone, color: 'purple' },
    { id: 'insurance' as const, label: 'Insurance', icon: Building2, color: 'orange' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Billing & Payments</h2>
          <p className="text-gray-500 mt-1">Create invoice and collect payments</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors min-h-[44px]">
            <Printer className="w-5 h-5" />
            Print
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 min-h-[44px]">
            <Send className="w-5 h-5" />
            Send Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Billing Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Selection */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-gray-900 mb-4">Patient Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Patient Name/ID</label>
                <input
                  type="text"
                  placeholder="Search patient..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue="Rahul Verma (PT001)"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Doctor</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Dr. Amit Sharma</option>
                  <option>Dr. Priya Patel</option>
                  <option>Dr. Rajesh Kumar</option>
                  <option>Dr. Meera Singh</option>
                </select>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Services & Items</h3>
              <button
                onClick={addItem}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors min-h-[44px]"
              >
                <Plus className="w-4 h-4" />
                Add Item
              </button>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                  <div className="grid grid-cols-12 gap-3 items-start">
                    {/* Category */}
                    <div className="col-span-12 md:col-span-3">
                      <label className="block text-xs text-gray-500 mb-1">Category</label>
                      <select
                        value={item.category}
                        onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="consultation">Consultation</option>
                        <option value="procedure">Procedure</option>
                        <option value="medicine">Medicine</option>
                        <option value="lab">Lab Test</option>
                      </select>
                    </div>

                    {/* Service */}
                    <div className="col-span-12 md:col-span-4">
                      <label className="block text-xs text-gray-500 mb-1">Service</label>
                      <select
                        value={item.service}
                        onChange={(e) => {
                          const selectedService = services[item.category].find(s => s.name === e.target.value);
                          updateItem(item.id, 'service', e.target.value);
                          if (selectedService) {
                            updateItem(item.id, 'unitPrice', selectedService.price);
                          }
                        }}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select service</option>
                        {services[item.category].map((service, idx) => (
                          <option key={idx} value={service.name}>{service.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-4 md:col-span-2">
                      <label className="block text-xs text-gray-500 mb-1">Qty</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Unit Price */}
                    <div className="col-span-4 md:col-span-2">
                      <label className="block text-xs text-gray-500 mb-1">Price</label>
                      <input
                        type="number"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Total */}
                    <div className="col-span-3 md:col-span-1 flex items-end">
                      <div className="w-full text-center">
                        <label className="block text-xs text-gray-500 mb-1">Total</label>
                        <p className="text-sm text-gray-900">₹{item.quantity * item.unitPrice}</p>
                      </div>
                    </div>

                    {/* Delete */}
                    <div className="col-span-1 md:col-span-1 flex items-end justify-center">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discount */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-gray-900 mb-4">Discount</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="w-24">
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <span className="text-gray-600">%</span>
            </div>
          </div>
        </div>

        {/* Invoice Preview */}
        <div className="space-y-6">
          {/* Invoice Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-6">
            <div className="mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900">Invoice Preview</h3>
                  <p className="text-xs text-gray-500">INV-{Date.now().toString().slice(-6)}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Patient:</span>
                  <span className="text-gray-900">Rahul Verma</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Patient ID:</span>
                  <span className="text-gray-900">PT001</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="text-gray-900">Dr. Amit Sharma</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-900">{new Date().toLocaleDateString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Cost Summary */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (5%)</span>
                <span className="text-gray-900">₹{tax.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Discount ({discount}%)</span>
                  <span className="text-green-600">- ₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="pt-3 border-t border-gray-200 flex justify-between">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-3">Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === method.id
                          ? `border-${method.color}-500 bg-${method.color}-50`
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${
                        paymentMethod === method.id ? `text-${method.color}-600` : 'text-gray-400'
                      }`} />
                      <span className={`text-xs ${
                        paymentMethod === method.id ? `text-${method.color}-900` : 'text-gray-600'
                      }`}>
                        {method.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:from-green-600 hover:to-green-700 transition-all shadow-lg shadow-green-500/30 min-h-[44px]">
              <div className="flex items-center justify-center gap-2">
                <DollarSign className="w-5 h-5" />
                <span>Collect ₹{total.toFixed(2)}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
