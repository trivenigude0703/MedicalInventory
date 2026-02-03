import { useState } from 'react';
import { Bell, AlertCircle, CheckCircle, Info } from 'lucide-react';

const Notifications = () => {
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'alert', message: 'Low stock: Paracetamol (Batch B123)', time: '2 mins ago' },
        { id: 2, type: 'success', message: 'Order PO-101 completed successfully.', time: '1 hour ago' },
        { id: 3, type: 'info', message: 'System maintenance scheduled for 10 PM.', time: '5 hours ago' },
    ]);

    const getIcon = (type) => {
        switch(type) {
            case 'alert': return <AlertCircle className="text-red-500" />;
            case 'success': return <CheckCircle className="text-green-500" />;
            default: return <Info className="text-blue-500" />;
        }
    };

    const handleClearAll = () => {
        setNotifications([]);
    };

    const handleDismiss = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Notifications</h1>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                <div className="bg-primary p-4 border-b border-primary flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Bell className="text-white" size={20} />
                        All Notifications
                    </h3>
                    <span className="bg-white/20 text-white px-3 py-1 rounded-lg text-sm border border-white/30">
                        {notifications.length} New
                    </span>
                </div>

                {notifications.length > 0 ? (
                    notifications.map((notif) => (
                        <div key={notif.id} className="p-4 border-b border-gray-50 dark:border-gray-700 flex items-start gap-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                             <div className={`p-2 rounded-lg bg-gray-50 dark:bg-gray-700`}>
                                {getIcon(notif.type)}
                             </div>
                             <div className="flex-1">
                                <p className="font-bold text-gray-800 dark:text-gray-200">{notif.message}</p>
                                <p className="text-xs text-primary dark:text-secondary font-medium mt-1">{notif.time}</p>
                             </div>
                             <button onClick={() => handleDismiss(notif.id)} className="text-gray-400 hover:text-red-500 text-sm font-medium transition">Dismiss</button>
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                        <Bell className="mx-auto text-gray-300 dark:text-gray-600 mb-2" size={48} />
                        <p>No new notifications</p>
                    </div>
                )}
            </div>
            
            {notifications.length > 0 && (
                <div className="text-center">
                    <button onClick={handleClearAll} className="text-primary hover:underline font-medium dark:text-secondary">Clear All Notifications</button>
                </div>
            )}
        </div>
    );
};

export default Notifications;