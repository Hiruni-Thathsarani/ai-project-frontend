import  { useState } from 'react';
import { XIcon } from 'lucide-react';
const RegisterModal = ({
  isOpen,
  onClose,
  eventTitle,
  eventDate
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const handleSubmit = e => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({
      name: '',
      email: '',
      phone: ''
    });
    onClose();
  };
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  if (!isOpen) return null;
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={e => {
    if (e.target === e.currentTarget) onClose();
  }}>
      <div className="bg-white rounded-lg w-full max-w-sm">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-bold text-[#020817]">Quick Registration</h2>
              <p className="text-sm text-gray-600">{eventTitle}</p>
              <p className="text-sm text-gray-500">{eventDate}</p>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <XIcon className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input type="text" name="name" required placeholder="John Doe" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d8ff00] focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input type="email" name="email" required placeholder="john@example.com" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d8ff00] focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input type="tel" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d8ff00] focus:border-transparent" />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={onClose} className="px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-sm bg-[#020817] text-white rounded-lg hover:bg-opacity-90">
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>;
};
export default RegisterModal;