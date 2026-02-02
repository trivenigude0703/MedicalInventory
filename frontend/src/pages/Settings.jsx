import { useState, useEffect } from 'react';
import { Save, Bell, Moon, Sun, Lock } from 'lucide-react';

const Settings = () => {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const toggleTheme = (isDark) => {
        setDarkMode(isDark);
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [notifications, setNotifications] = useState({
        email: true,
        sms: false
    });

    const handleSaveSecurity = async (e) => {
        e.preventDefault();
        if (!password) {
            alert('Please enter a new password');
            return;
        }
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo?.token}`,
                },
            };
            await axios.put('http://localhost:5000/api/auth/password', { password }, config);
            alert('Password updated successfully!');
            setPassword('');
            setConfirmPassword('');
        } catch (error) {
            console.error('Error updating password', error);
            alert(error.response?.data?.message || 'Failed to update password');
        }
    };

    const handleSaveNotifications = () => {
        // Mock save for notifications
        alert('Notification preferences saved!');
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Settings</h1>

            {/* Notification Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2 dark:text-white">
                        <Bell size={20} className="text-primary dark:text-secondary" /> Notification Preferences
                    </h3>
                    <button 
                        onClick={handleSaveNotifications}
                        className="text-primary hover:text-secondary font-bold text-sm"
                    >
                        Save Preferences
                    </button>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-gray-700 dark:text-gray-300">Email Alerts on Low Stock</span>
                        <input 
                            type="checkbox" 
                            className="w-10 h-5 bg-gray-200 rounded-full appearance-none checked:bg-primary cursor-pointer transition relative before:content-[''] before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-[2px] before:left-[2px] checked:before:left-[22px] before:transition-all" 
                            checked={notifications.email}
                            onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-gray-700 dark:text-gray-300">SMS Alerts on Expiry</span>
                        <input 
                            type="checkbox" 
                            className="w-10 h-5 bg-gray-200 rounded-full appearance-none checked:bg-primary cursor-pointer transition relative before:content-[''] before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-[2px] before:left-[2px] checked:before:left-[22px] before:transition-all" 
                            checked={notifications.sms}
                            onChange={(e) => setNotifications({...notifications, sms: e.target.checked})}
                        />
                    </div>
                </div>
            </div>

            {/* Appearance Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
                    <Sun size={20} className="text-primary dark:text-secondary" /> Appearance
                </h3>
                <div className="flex gap-4">
                    <button 
                        onClick={() => toggleTheme(false)}
                        className={`flex-1 py-3 border-2 rounded-lg font-bold flex justify-center items-center gap-2 transition ${
                            !darkMode ? 'border-primary bg-teal-50 text-primary' : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                    >
                        <Sun size={20} /> Light Mode
                    </button>
                    <button 
                        onClick={() => toggleTheme(true)}
                        className={`flex-1 py-3 border-2 rounded-lg font-bold flex justify-center items-center gap-2 transition ${
                            darkMode ? 'border-primary bg-teal-900/20 text-secondary shadow-lg shadow-primary/20' : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                    >
                        <Moon size={20} /> Dark Mode
                    </button>
                </div>
            </div>

            {/* Security Section */}
            <form onSubmit={handleSaveSecurity} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
                    <Lock size={20} className="text-primary dark:text-secondary" /> Security
                </h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Change Password</label>
                        <input 
                            type="password" 
                            placeholder="New Password" 
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white outline-none focus:border-primary mb-2" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <input 
                            type="password" 
                            placeholder="Confirm Password" 
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white outline-none focus:border-primary" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <button 
                        type="submit"
                        className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-secondary transition flex items-center gap-2"
                    >
                        <Save size={20} /> Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;
