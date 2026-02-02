import { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const MedicineList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo?.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/medicines', config);
            setMedicines(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching medicines', error);
            // Fallback to placeholder if backend fails
            const placeholder = [
                { _id: '1', name: 'Paracetamol', batchNumber: 'B123', quantity: 50, expiryDate: '2025-12-01', unitPrice: 5.00 },
                { _id: '2', name: 'Amoxicillin', batchNumber: 'B124', quantity: 12, expiryDate: '2024-05-15', unitPrice: 12.50 },
                { _id: '3', name: 'Ibuprofen', batchNumber: 'B125', quantity: 100, expiryDate: '2026-01-20', unitPrice: 8.00 },
            ];
            setMedicines(placeholder);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this medicine?')) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo?.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/medicines/${id}`, config);
                setMedicines(medicines.filter((med) => med._id !== id));
            } catch (error) {
                console.error('Delete error', error);
                // For demonstration if it's local only
                setMedicines(medicines.filter((med) => med._id !== id));
            }
        }
    };

    const filteredMedicines = medicines.filter(med => 
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Medicine Inventory</h1>
                <Link to="/medicines/add" className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 transition">
                    <Plus size={20} />
                    <span>Add Medicine</span>
                </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition-colors">
                <Search className="text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search medicines..." 
                    className="flex-1 outline-none text-gray-700 dark:text-gray-200 bg-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-100 dark:border-gray-600">
                        <tr>
                            <th className="p-4 font-semibold bg-primary text-white">Medicine Name</th>
                            <th className="p-4 font-semibold bg-primary text-white">Batch No</th>
                            <th className="p-4 font-semibold bg-primary text-white">Stock</th>
                            <th className="p-4 font-semibold bg-primary text-white">Price</th>
                            <th className="p-4 font-semibold bg-primary text-white">Expiry Date</th>
                            <th className="p-4 font-semibold bg-primary text-white">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="6" className="p-4 text-center dark:text-gray-400">Loading...</td></tr>
                        ) : filteredMedicines.map((med) => (
                            <tr key={med._id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                                <td className="p-4 text-gray-800 dark:text-gray-200 font-medium">{med.name}</td>
                                <td className="p-4 text-gray-600 dark:text-gray-400">{med.batchNumber}</td>
                                <td className={`p-4 font-semibold ${med.quantity < 15 ? 'text-red-500' : 'text-green-600 dark:text-green-500'}`}>
                                    {med.quantity}
                                </td>
                                <td className="p-4 text-gray-800 dark:text-gray-200">${med.unitPrice}</td>
                                <td className="p-4 text-gray-600 dark:text-gray-400">{new Date(med.expiryDate).toLocaleDateString()}</td>
                                <td className="p-4 flex gap-3">
                                    <Link to={`/medicines/edit/${med._id}`} className="text-blue-500 hover:text-blue-400 transition">
                                        <Edit size={18} />
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(med._id)}
                                        className="text-red-500 hover:text-red-400 transition"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MedicineList;
