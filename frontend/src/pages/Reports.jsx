import { FileBarChart, Download, Calendar, FileText } from 'lucide-react';

const Reports = () => {
    const downloadReport = (title, filename) => {
        const content = `Report Title: ${title}\nGenerated On: ${new Date().toLocaleDateString()}\n\nSample Data:\nItem,Quantity,Status\nItem A,10,Active\nItem B,5,Low Stock`;
        const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 hover:shadow-md transition cursor-pointer">
                    <FileBarChart className="text-blue-600 mb-4" size={32} />
                    <h3 className="text-xl font-bold text-blue-900">Inventory Report</h3>
                    <p className="text-blue-700 text-sm mb-4">Stock levels, value, and expiry details.</p>
                    <button onClick={() => downloadReport("Inventory Report", "inventory_report.csv")} className="text-blue-600 font-bold flex items-center gap-2 hover:underline">Download CSV <Download size={16}/></button>
                 </div>

                 <div className="bg-teal-50 p-6 rounded-xl border border-teal-100 hover:shadow-md transition cursor-pointer">
                    <FileBarChart className="text-teal-600 mb-4" size={32} />
                    <h3 className="text-xl font-bold text-teal-900">Sales Report</h3>
                    <p className="text-teal-700 text-sm mb-4">Daily, weekly, and monthly sales data.</p>
                    <button onClick={() => downloadReport("Sales Report", "sales_report.csv")} className="text-teal-600 font-bold flex items-center gap-2 hover:underline">Download CSV <Download size={16}/></button>
                 </div>

                 <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 hover:shadow-md transition cursor-pointer">
                    <FileBarChart className="text-purple-600 mb-4" size={32} />
                    <h3 className="text-xl font-bold text-purple-900">Supplier Report</h3>
                     <p className="text-purple-700 text-sm mb-4">Purchase history and supplier performance.</p>
                    <button onClick={() => downloadReport("Supplier Report", "supplier_report.csv")} className="text-purple-600 font-bold flex items-center gap-2 hover:underline">Download CSV <Download size={16}/></button>
                 </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-primary p-4 border-b border-primary flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white">Generated Reports History</h3>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/20 text-white border border-white/30">
                        <Calendar size={18} />
                        <span className="text-sm">Last 30 Days</span>
                    </div>
                </div>
                <div className="p-6 space-y-4">
                     {[1, 2, 3].map((item) => (
                        <div key={item} className="flex justify-between items-center p-4 border border-primary/20 rounded-lg bg-primary hover:bg-primary/90 transition text-white">
                             <div className="flex items-center gap-4">
                                <div className="bg-white/20 p-2 rounded-lg"><FileText size={20} className="text-white"/></div>
                                <div>
                                    <p className="font-bold text-white">Monthly Sales Record - March 2024</p>
                                    <p className="text-xs text-white/80">Generated on Mar 31, 2024</p>
                                </div>
                             </div>
                             <button onClick={() => downloadReport("History Report", "history_report.csv")} className="text-white bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg font-medium">Download</button>
                        </div>
                     ))}
                </div>
            </div>
        </div>
    );
};

export default Reports;