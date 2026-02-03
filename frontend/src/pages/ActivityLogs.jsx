import { Clock, User } from 'lucide-react';

const ActivityLogs = () => {
    const logs = [
        { id: 1, action: 'Added new medicine: Aspirin', user: 'Dr. Smith', time: '10 mins ago', date: '2024-03-05' },
        { id: 2, action: 'Updated stock: Paracetamol', user: 'Nurse Sarah', time: '1 hour ago', date: '2024-03-05' },
        { id: 3, action: 'Deleted supplier: Old Pharma', user: 'Dr. Smith', time: 'Yesterday', date: '2024-03-04' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Activity Logs</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                {logs.map((log) => (
                    <div key={log.id} className="p-4 border-b border-gray-50 flex items-center justify-between hover:bg-gray-50 transition">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-gray-100 rounded-full text-gray-600">
                                <Clock size={20} />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900">{log.action}</p>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                    <span className="flex items-center gap-1"><User size={14} /> {log.user}</span>
                                    <span>•</span>
                                    <span>{log.date} ({log.time})</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
             <button className="w-full py-2 text-primary font-bold hover:bg-gray-50 rounded-lg transition">Load More Logs</button>
        </div>
    );
};

export default ActivityLogs;