import { Plus, Phone, Mail, MapPin, Users } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const SupplierManage = () => {
    const navigate = useNavigate();
    const suppliers = [
        { id: 1, name: 'Pfizer Inc', contact: 'John Doe', email: 'john@pfizer.com', phone: '+1 234 567 890', address: 'New York, USA' },
        { id: 2, name: 'Sun Pharma', contact: 'Amit Sharma', email: 'amit@sunpharma.com', phone: '+91 987 654 3210', address: 'Mumbai, India' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Supplier Management</h1>
                <button 
                    onClick={() => navigate('/suppliers/add')}
                    className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                >
                    <Plus size={20} />
                    <span>Add Supplier</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suppliers.map((supplier) => (
                    <div key={supplier.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-gray-800">{supplier.name}</h3>
                            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Active</span>
                        </div>
                        <div className="space-y-3 text-gray-600">
                             <div className="flex items-center gap-3">
                                <Users size={18} className="text-primary" />
                                <span>{supplier.contact}</span>
                             </div>
                             <div className="flex items-center gap-3">
                                <Mail size={18} className="text-primary" />
                                <span>{supplier.email}</span>
                             </div>
                             <div className="flex items-center gap-3">
                                <Phone size={18} className="text-primary" />
                                <span>{supplier.phone}</span>
                             </div>
                             <div className="flex items-center gap-3">
                                <MapPin size={18} className="text-primary" />
                                <span>{supplier.address}</span>
                             </div>
                        </div>
                        <div className="mt-6 flex gap-3">
                            <button onClick={() => navigate(`/suppliers/edit/${supplier.id}`)} className="flex-1 border border-gray-200 py-2 rounded-lg hover:bg-gray-50">Edit</button>
                            <button onClick={() => navigate(`/orders?supplier=${encodeURIComponent(supplier.name)}`)} className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-secondary">View Orders</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SupplierManage;