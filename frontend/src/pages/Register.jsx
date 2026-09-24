import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'staff'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert('Account created successfully! Please log in.');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div 
            className="min-h-screen flex items-center justify-center bg-gray-100 bg-cover bg-center relative"
            style={{ backgroundImage: "url('/medical_bg.png')" }}
        >
            <div className="absolute inset-0 backdrop-blur-[2px]"></div>
            <div className="relative z-10 w-full max-w-md p-8">
                <h2 className="text-3xl font-bold text-center text-primary mb-8">Create Account</h2>
                {error && (
                    <div className="mb-4 px-4 py-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
                        {error}
                    </div>
                )}
                <form onSubmit={handleRegister} className="space-y-6">
                    <div>
                        <label className="block text-primary font-bold mb-2">Full Name</label>
                        <input 
                            name="name" type="text" 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/70 text-gray-900 placeholder-gray-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
                            placeholder="John Doe"
                            value={formData.name} onChange={handleChange} required
                        />
                    </div>
                    <div>
                        <label className="block text-primary font-bold mb-2">Email Address</label>
                        <input 
                            name="email" type="email" 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/70 text-gray-900 placeholder-gray-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
                            placeholder="staff@hospital.com"
                            value={formData.email} onChange={handleChange} required
                        />
                    </div>
                    <div>
                        <label className="block text-primary font-bold mb-2">Password</label>
                        <input 
                            name="password" type="password" 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/70 text-gray-900 placeholder-gray-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
                            placeholder="••••••••"
                            value={formData.password} onChange={handleChange} required
                        />
                    </div>
                    <div>
                        <label className="block text-primary font-bold mb-2">Role</label>
                        <select 
                            name="role" 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/70 text-gray-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
                            value={formData.role} onChange={handleChange}
                        >
                            <option value="staff">Staff</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-primary hover:bg-teal-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition duration-300 shadow-lg shadow-teal-700/30"
                    >
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                    <div className="text-center mt-4">
                        <Link to="/login" className="text-sm text-teal-700 hover:text-teal-900 transition font-medium">Already have an account? Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;