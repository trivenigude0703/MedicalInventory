import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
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
                <h2 className="text-3xl font-bold text-center text-primary mb-8">Welcome Back</h2>
                {error && (
                    <div className="mb-4 px-4 py-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
                        {error}
                    </div>
                )}
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-primary font-bold mb-2">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/70 text-gray-900 placeholder-gray-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
                            placeholder="admin@hospital.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-primary font-bold mb-2">Password</label>
                        <input 
                            type="password" 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/70 text-gray-900 placeholder-gray-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-primary hover:bg-teal-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition duration-300 shadow-lg shadow-teal-700/30"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <div className="text-center mt-4">
                        <Link to="/register" className="text-sm text-teal-700 hover:text-teal-900 transition font-medium">Don't have an account? Register</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;