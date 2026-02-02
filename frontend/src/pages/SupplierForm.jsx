import { useState } from 'react';
import { Save, X, Building, User, Mail, Phone, MapPin } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const SupplierForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '', contact: '', email: '', phone: '', address: ''
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Backend logic here
        navigate('/suppliers');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">{id ? 'Update Supplier' : 'Add New Supplier'}</h1>
                <button onClick={() => navigate('/suppliers')} className="text-gray-500 hover:text-gray-700">
                    <X size={24} />
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 md:col-span-2 overflow-hidden">
                    <div className="bg-primary p-4 border-b border-primary">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Building className="text-white" size={20} />
                            Company Information
                        </h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Company Name</label>
                            <input name="name" type="text" placeholder="e.g. Pfizer Inc" onChange={handleChange} className="w-full input-field" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Address</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                                <textarea name="address" rows="2" placeholder="Full office address" onChange={handleChange} className="w-full input-field pl-10"></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Person */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 md:col-span-2 overflow-hidden">
                    <div className="bg-primary p-4 border-b border-primary">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <User className="text-white" size={20} />
                            Contact Person Details
                        </h2>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-medium mb-2">Contact Person Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input name="contact" type="text" placeholder="e.g. John Doe" onChange={handleChange} className="w-full input-field pl-10" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input name="email" type="email" placeholder="john@example.com" onChange={handleChange} className="w-full input-field pl-10" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input name="phone" type="tel" placeholder="+1 234 567 890" onChange={handleChange} className="w-full input-field pl-10" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 flex gap-4 pt-2">
                    <button type="button" onClick={() => navigate('/suppliers')} className="btn-secondary flex-1">Cancel</button>
                    <button type="submit" className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-secondary transition font-bold flex justify-center items-center gap-2">
                        <Save size={20} />
                        Save Supplier
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SupplierForm;
