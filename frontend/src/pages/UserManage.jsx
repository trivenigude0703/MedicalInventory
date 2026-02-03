import { useState, useEffect } from 'react';
import { UserPlus, Edit, Trash2, Shield } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const UserManage = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo?.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/auth', config);
            setUsers(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching users', error);
            // Fallback for demo
            const placeholder = [
                { _id: '1', name: 'Dr. Smith', email: 'admin@hospital.com', role: 'admin', status: 'Active' },
                { _id: '2', name: 'Nurse Sarah', email: 'sarah@hospital.com', role: 'staff', status: 'Active' },
                { _id: '3', name: 'John Doe', email: 'john@hospital.com', role: 'staff', status: 'Inactive' },
            ];
            setUsers(placeholder);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo?.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/auth/${id}`, config);
                setUsers(users.filter(user => user._id !== id));
            } catch (error) {
                console.error('Delete error', error);
                // Demo fallback
                setUsers(users.filter(user => user._id !== id));
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">User Management</h1>
                <button onClick={() => navigate('/users/add')} className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 transition">
                    <UserPlus size={20} />
                    <span>Add New User</span>
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                <table className="w-full text-left">
                    <thead className="bg-primary text-white border-b border-primary">
                        <tr>
                            <th className="p-4 font-semibold">Name</th>
                            <th className="p-4 font-semibold">Email</th>
                            <th className="p-4 font-semibold">Role</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" className="p-4 text-center dark:text-gray-400">Loading...</td></tr>
                        ) : users.map((user) => (
                            <tr key={user._id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                                <td className="p-4 font-bold text-gray-800 dark:text-gray-200 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
                                        {user.name?.charAt(0)}
                                    </div>
                                    {user.name}
                                </td>
                                <td className="p-4 text-gray-600 dark:text-gray-400">{user.email}</td>
                                <td className="p-4 text-capitalize">
                                    <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold w-fit ${
                                        user.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                    }`}>
                                        <Shield size={12} /> {user.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                        user.status === 'Inactive' ? 'text-gray-500 bg-gray-100 dark:bg-gray-700 dark:text-gray-400' : 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400'
                                    }`}>
                                        {user.status || 'Active'}
                                    </span>
                                </td>
                                <td className="p-4 flex gap-3">
                                    <Link to={`/users/edit/${user._id}`} className="text-blue-500 hover:text-blue-400 transition">
                                        <Edit size={18} />
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(user._id)}
                                        className="text-red-500 hover:text-red-400 transition"
                                    >
                                        <Trash2 size={18} />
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

export default UserManage;
