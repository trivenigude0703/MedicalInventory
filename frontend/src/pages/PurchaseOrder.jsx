import { ShoppingCart, Plus, Filter } from 'lucide-react';

import { useNavigate, useLocation } from 'react-router-dom';

const PurchaseOrder = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const supplierFilter = searchParams.get('supplier');

    const allOrders = [
        { id: 101, supplier: 'Pfizer Inc', items: 'Paracetamol (x500)', total: '$2,500', status: 'Pending', date: '2024-03-05' },
        { id: 102, supplier: 'Sun Pharma', items: 'Antibiotics (x200)', total: '$1,200', status: 'Completed', date: '2024-02-28' },
    ];

    const orders = supplierFilter 
        ? allOrders.filter(order => order.supplier === supplierFilter)
        : allOrders;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Purchase Orders</h1>
                <button 
                    onClick={() => navigate('/orders/add')}
                    className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                >
                    <Plus size={20} />
                    <span>New Order</span>
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-primary text-white">
                        <tr>
                            <th className="p-4 font-semibold">Order ID</th>
                            <th className="p-4 font-semibold">Supplier</th>
                            <th className="p-4 font-semibold">Items</th>
                            <th className="p-4 font-semibold">Total Amount</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Order Date</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-800">PO-{order.id}</td>
                                <td className="p-4 text-gray-800">{order.supplier}</td>
                                <td className="p-4 text-gray-600 text-sm">{order.items}</td>
                                <td className="p-4 font-bold text-gray-800">{order.total}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                        order.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-500">{order.date}</td>
                                <td className="p-4">
                                    <button className="text-primary hover:underline">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PurchaseOrder;