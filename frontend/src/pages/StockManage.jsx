import { useState, useEffect } from 'react';
import { Activity, ArrowDown, ArrowUp, Search } from 'lucide-react';
import axios from 'axios';

const StockManage = () => {
    const [medicines, setMedicines] = useState([]);
    const [selectedMed, setSelectedMed] = useState('');
    const [quantity, setQuantity] = useState('');
    const [action, setAction] = useState('Add Stock (+)');
    const [stockLogs, setStockLogs] = useState([
        { id: 1, name: 'Paracetamol', action: 'Increased', quantity: 50, date: '2024-03-01', user: 'Admin' },
        { id: 2, name: 'Amoxicillin', action: 'Decreased', quantity: 10, date: '2024-03-02', user: 'Staff' },
    ]);

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: { Authorization: `Bearer ${userInfo?.token}` },
            };
            const { data } = await axios.get('http://localhost:5000/api/medicines', config);
            setMedicines(data);
        } catch (error) {
            console.error('Error fetching medicines', error);
        }
    };

    const handleUpdate = async () => {
        if (!selectedMed || !quantity) {
            alert('Please select a medicine and enter quantity');
            return;
        }

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: { Authorization: `Bearer ${userInfo?.token}` },
            };
            
            await axios.patch(`http://localhost:5000/api/medicines/stock/${selectedMed}`, {
                action,
                quantity
            }, config);

            const medObj = medicines.find(m => m._id === selectedMed);
            
            // Log the adjustment (UI only)
            const newLog = {
                id: Date.now(),
                name: medObj?.name || 'Unknown',
                action: action.includes('+') ? 'Increased' : 'Decreased',
                quantity: quantity,
                date: new Date().toISOString().split('T')[0],
                user: userInfo?.name || 'Admin'
            };

            setStockLogs([newLog, ...stockLogs]);
            setQuantity('');
            setSelectedMed('');
            alert('Stock updated successfully!');
        } catch (error) {
            console.error('Update error', error);
            alert('Failed to update stock');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Stock Management</h1>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                <h3 className="text-xl font-bold mb-4 dark:text-white">Quick Adjustment</h3>
                <div className="flex gap-4">
                     <select 
                        className="flex-1 input-field h-[42px] px-3 border border-gray-200 dark:border-gray-600 rounded-lg outline-none focus:border-primary bg-white dark:bg-gray-700 dark:text-white"
                        value={selectedMed}
                        onChange={(e) => setSelectedMed(e.target.value)}
                     >
                        <option value="">Select Medicine</option>
                        {medicines.map(med => (
                            <option key={med._id} value={med._id}>{med.name} (Current: {med.quantity})</option>
                        ))}
                     </select>
                     <select 
                        className="input-field w-40 h-[42px] px-3 border border-gray-200 dark:border-gray-600 rounded-lg outline-none focus:border-primary bg-white dark:bg-gray-700 dark:text-white"
                        value={action}
                        onChange={(e) => setAction(e.target.value)}
                     >
                        <option>Add Stock (+)</option>
                        <option>Remove Stock (-)</option>
                     </select>
                     <input 
                        type="number" 
                        placeholder="Qty" 
                        className="input-field w-24 h-[42px] px-3 border border-gray-200 dark:border-gray-600 rounded-lg outline-none focus:border-primary bg-white dark:bg-gray-700 dark:text-white"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                     />
                     <button 
                        onClick={handleUpdate}
                        className="bg-primary text-white px-6 rounded-lg font-bold hover:opacity-90 transition"
                     >
                        Update
                     </button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                <div className="p-4 border-b border-gray-100 dark:border-gray-700 font-bold text-lg dark:text-white">Stock Adjustment Logs</div>
                <table className="w-full text-left">
                    <thead className="bg-primary text-white">
                        <tr>
                            <th className="p-4 font-semibold">Medicine</th>
                            <th className="p-4 font-semibold">Action</th>
                            <th className="p-4 font-semibold">Quantity</th>
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Changed By</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stockLogs.map((log) => (
                            <tr key={log.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                                <td className="p-4 font-medium dark:text-gray-200">{log.name}</td>
                                <td className="p-4 flex items-center gap-2">
                                    {log.action === 'Increased' ? <ArrowUp size={16} className="text-green-500" /> : <ArrowDown size={16} className="text-red-500" />}
                                    <span className={log.action === 'Increased' ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}>{log.action}</span>
                                </td>
                                <td className="p-4 font-bold dark:text-white">{log.quantity}</td>
                                <td className="p-4 text-gray-500 dark:text-gray-400">{log.date}</td>
                                <td className="p-4 text-gray-800 dark:text-gray-200">{log.user}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StockManage;
