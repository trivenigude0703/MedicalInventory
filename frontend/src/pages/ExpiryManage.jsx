import { AlertTriangle, Trash2 } from 'lucide-react';

const ExpiryManage = () => {
    const expiredMeds = [
        { id: 1, name: 'Vitamin C', batch: 'V202', expiry: '2024-02-20', stock: 15 },
        { id: 2, name: 'Cough Syrup', batch: 'C999', expiry: '2024-01-10', stock: 5 },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Expiry Management</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-red-50 p-6 rounded-xl border border-red-100 flex items-center gap-4">
                    <div className="p-3 bg-red-100 rounded-full text-red-600"><AlertTriangle size={32} /></div>
                    <div>
                        <h3 className="text-xl font-bold text-red-800">Expired Items</h3>
                        <p className="text-red-600">Action required immediately</p>
                    </div>
                 </div>
                 <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 flex items-center gap-4">
                    <div className="p-3 bg-orange-100 rounded-full text-orange-600"><AlertTriangle size={32} /></div>
                    <div>
                        <h3 className="text-xl font-bold text-orange-800">Expiring Soon (30 Days)</h3>
                        <p className="text-orange-600">Review stock levels</p>
                    </div>
                 </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-4 border-b border-gray-100 font-bold text-lg text-red-600 flex items-center gap-2">
                    <AlertTriangle size={20} /> Expired Medicines List
                </div>
                <table className="w-full text-left">
                    <thead className="bg-primary text-white">
                        <tr>
                            <th className="p-4 font-semibold">Medicine Name</th>
                            <th className="p-4 font-semibold">Batch</th>
                            <th className="p-4 font-semibold">Expiry Date</th>
                            <th className="p-4 font-semibold">Stock</th>
                            <th className="p-4 font-semibold">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expiredMeds.map((med) => (
                            <tr key={med.id} className="border-b border-gray-50">
                                <td className="p-4 font-bold text-gray-800">{med.name}</td>
                                <td className="p-4 text-gray-600">{med.batch}</td>
                                <td className="p-4 text-red-600 font-bold">{med.expiry}</td>
                                <td className="p-4 font-medium">{med.stock}</td>
                                <td className="p-4">
                                    <button 
                                        onClick={() => alert(`Dispensing started for ${med.name}`)}
                                        className="text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg flex items-center gap-2 transition"
                                    >
                                        <Trash2 size={16} /> Dispose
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

export default ExpiryManage;