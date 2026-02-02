import { Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <header className="bg-white dark:bg-gray-800 shadow-sm h-16 flex items-center justify-between px-8 border-b dark:border-gray-700 transition-colors duration-300">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Welcome Back, Admin</h2>
            <div className="flex items-center gap-6">
                <button 
                    onClick={() => navigate('/notifications')}
                    className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                    <Bell size={20} className="text-gray-600 dark:text-gray-300" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="flex items-center gap-3 border-l pl-6 border-gray-200 dark:border-gray-700">
                    <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">Dr. Smith</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Administrator</p>
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        DS
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
