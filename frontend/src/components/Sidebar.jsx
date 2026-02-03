import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Pill, ShoppingCart, Users, FileText, 
  Settings, HelpCircle, LogOut, Package, AlertTriangle, 
  Truck, Activity, Bell
} from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Medicines', path: '/medicines', icon: <Pill size={20} /> },
        { name: 'Add Medicine', path: '/medicines/add', icon: <Package size={20} /> },
        { name: 'Stock Manage', path: '/stock', icon: <Activity size={20} /> },
        { name: 'Expiry Manage', path: '/expiry', icon: <AlertTriangle size={20} /> },
        { name: 'Suppliers', path: '/suppliers', icon: <Truck size={20} /> },
        { name: 'Purchase Orders', path: '/orders', icon: <ShoppingCart size={20} /> },
        { name: 'Sales Records', path: '/sales', icon: <FileText size={20} /> },
        { name: 'Reports', path: '/reports', icon: <FileText size={20} /> },
        { name: 'Notifications', path: '/notifications', icon: <Bell size={20} /> },
        { name: 'Users', path: '/users', icon: <Users size={20} /> },
        { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
        { name: 'Help', path: '/help', icon: <HelpCircle size={20} /> },
    ];

    return (
        <div className="bg-dark dark:bg-[#0f172a] text-white w-64 min-h-screen flex flex-col transition-all duration-300 z-50 relative">
            <div className="p-5 text-2xl font-bold flex items-center gap-2 border-b border-gray-700">
                <span className="text-secondary">Med</span>Inventory
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1">
                    {menuItems.map((item) => (
                        <li key={item.path}>
                            <Link 
                                to={item.path} 
                                className={`flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors ${
                                    location.pathname === item.path ? 'bg-primary border-r-4 border-accent' : ''
                                }`}
                            >
                                {item.icon}
                                <span>{item.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-gray-700">
                <Link to="/login" className="flex items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 transition-colors">
                    <LogOut size={20} />
                    <span>Logout</span>
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
