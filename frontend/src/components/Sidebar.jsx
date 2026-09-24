import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Pill, ShoppingCart, Users, FileText, 
  Settings, HelpCircle, LogOut, Package, AlertTriangle, 
  Truck, Activity, Bell, ClipboardList, BarChart2, Shield
} from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    const role = userInfo?.role; // 'admin' or 'staff'

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    // ── Menu items visible to EVERYONE (staff + admin) ──────────────────────
    const commonItems = [
        { name: 'Dashboard',       path: '/dashboard',     icon: <LayoutDashboard size={20} /> },
        { name: 'Medicines',       path: '/medicines',     icon: <Pill size={20} /> },
        { name: 'Add Medicine',    path: '/medicines/add', icon: <Package size={20} /> },
        { name: 'Stock Manage',    path: '/stock',         icon: <Activity size={20} /> },
        { name: 'Expiry Manage',   path: '/expiry',        icon: <AlertTriangle size={20} /> },
        { name: 'Sales Records',   path: '/sales',         icon: <FileText size={20} /> },
        { name: 'Notifications',   path: '/notifications', icon: <Bell size={20} /> },
        { name: 'Settings',        path: '/settings',      icon: <Settings size={20} /> },
        { name: 'Help',            path: '/help',          icon: <HelpCircle size={20} /> },
    ];

    // ── Admin-only items ─────────────────────────────────────────────────────
    const adminItems = [
        { name: 'Suppliers',       path: '/suppliers',     icon: <Truck size={20} /> },
        { name: 'Purchase Orders', path: '/orders',        icon: <ShoppingCart size={20} /> },
        { name: 'Reports',         path: '/reports',       icon: <BarChart2 size={20} /> },
        { name: 'User Management', path: '/users',         icon: <Users size={20} /> },
        { name: 'Activity Logs',   path: '/logs',          icon: <ClipboardList size={20} /> },
    ];

    const menuItems = role === 'admin'
        ? [...commonItems, ...adminItems]
        : commonItems;

    return (
        <div className="bg-dark dark:bg-[#0f172a] text-white w-64 min-h-screen flex flex-col transition-all duration-300 z-50 relative">
            {/* Logo */}
            <div className="p-5 text-2xl font-bold flex items-center gap-2 border-b border-gray-700">
                <span className="text-secondary">Med</span>Inventory
            </div>

            {/* Role Badge */}
            <div className="px-5 py-3 border-b border-gray-700">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold w-fit
                    ${role === 'admin' 
                        ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' 
                        : 'bg-teal-600/20 text-teal-300 border border-teal-500/30'}`}
                >
                    <Shield size={12} />
                    {role === 'admin' ? 'Administrator' : 'Staff Member'}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
                {/* Common items */}
                <ul className="space-y-1">
                    {commonItems.map((item) => (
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

                {/* Admin-only section */}
                {role === 'admin' && (
                    <>
                        <div className="px-6 pt-5 pb-2">
                            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Admin Controls</p>
                        </div>
                        <ul className="space-y-1">
                            {adminItems.map((item) => (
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
                    </>
                )}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-gray-700">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
