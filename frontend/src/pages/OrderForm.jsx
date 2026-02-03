import { useState } from 'react';
import { Save, X, ShoppingCart, DollarSign, Calendar, Package } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const OrderForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        supplier: '', items: '', total: '', status: 'Pending', date: ''
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Backend logic here
        navigate('/orders');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">{id ? 'Edit Order' : 'Create New Order'}</h1>
                <button onClick={() => navigate('/orders')} className="text-gray-500 hover:text-gray-700">
                    <X size={24} />
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 md:col-span-2 overflow-hidden">
                    <div className="bg-primary p-4 border-b border-primary">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <ShoppingCart className="text-white" size={20} />
                            Order Details
                        </h2>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                             <label className="block text-gray-700 font-medium mb-2">Supplier</label>
                             <select name="supplier" onChange={handleChange} className="w-full input-field">
                                <option>Select Supplier</option>
                                <option>Pfizer Inc</option>
                                <option>Sun Pharma</option>
                                <option>MediCorp Ltd</option>
                             </select>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Order Date</label>
                            <div className="relative">
                                <input name="date" type="date" onChange={handleChange} className="w-full input-field" />
                            </div>
                        </div>
                        
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-medium mb-2">Items</label>
                            <div className="relative">
                                <Package className="absolute left-3 top-3 text-gray-400" size={18} />
                                <textarea name="items" rows="3" placeholder="e.g. Paracetamol (x500), Amoxicillin (x200)" onChange={handleChange} className="w-full input-field pl-10"></textarea>
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Total Amount ($)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input name="total" type="number" placeholder="0.00" onChange={handleChange} className="w-full input-field pl-10" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Status</label>
                            <select name="status" onChange={handleChange} className="w-full input-field">
                                <option value="Pending">Pending</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 flex gap-4 pt-2">
                    <button type="button" onClick={() => navigate('/orders')} className="btn-secondary flex-1">Cancel</button>
                    <button type="submit" className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-secondary transition font-bold flex justify-center items-center gap-2">
                        <Save size={20} />
                        Save Order
                    </button>
                </div>
            </form>
        </div>
    );
};

export default OrderForm;
