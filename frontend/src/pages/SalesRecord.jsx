import { FileText, Download } from 'lucide-react';

const SalesRecord = () => {
    const sales = [
        { id: 201, medicine: 'Paracetamol', qty: 2, amount: '$10.00', date: '2024-03-05 10:30 AM', user: 'Staff A' },
        { id: 202, medicine: 'Metformin', qty: 1, amount: '$15.50', date: '2024-03-05 11:15 AM', user: 'Staff B' },
    ];

    const downloadCSV = () => {
        const headers = ["Ref ID", "Medicine", "Qty", "Total Amount", "Sold By", "Date & Time"];
        const rows = sales.map(s => [s.id, s.medicine, s.qty, s.amount, s.user, s.date]);
        
        const csvContent = "data:text/csv;charset=utf-8," 
            + [headers, ...rows].map(e => e.join(",")).join("\n");
            
        const link = document.createElement("a");
        link.setAttribute("href", encodeURI(csvContent));
        link.setAttribute("download", "sales_records.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Sales Records</h1>
                <button onClick={downloadCSV} className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg flex items-center gap-2 text-gray-700 transition">
                    <Download size={20} />
                    <span>Export CSV</span>
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-primary text-white">
                         <tr>
                            <th className="p-4 font-semibold">Ref ID</th>
                            <th className="p-4 font-semibold">Medicine</th>
                            <th className="p-4 font-semibold">Qty</th>
                            <th className="p-4 font-semibold">Total Amount</th>
                            <th className="p-4 font-semibold">Sold By</th>
                            <th className="p-4 font-semibold">Date & Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.map((sale) => (
                            <tr key={sale.id} className="border-b border-gray-50">
                                <td className="p-4 font-mono text-gray-500">#{sale.id}</td>
                                <td className="p-4 font-medium text-gray-800">{sale.medicine}</td>
                                <td className="p-4">{sale.qty}</td>
                                <td className="p-4 font-bold text-gray-800">{sale.amount}</td>
                                <td className="p-4 text-gray-600">{sale.user}</td>
                                <td className="p-4 text-gray-500 text-sm">{sale.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SalesRecord;