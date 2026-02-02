import { useState, useEffect } from "react";
import { Save, X, User, Mail, Shield, Lock, Phone } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const UserForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "Staff",
        status: "Active",
        password: "",
        phone: ""
    });

    useEffect(() => {
        if (isEdit) {
            // Simulator fetch data for edit
            setFormData({
                name: "Dr. Smith",
                email: "admin@hospital.com",
                role: "Admin",
                status: "Active",
                password: "password123", // usually empty, but just for demo
                phone: "123-456-7890"
            });
        }
    }, [isEdit]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`User ${isEdit ? "updated" : "added"} successfully!`);
        navigate("/users");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">{isEdit ? "Edit User" : "Add New User"}</h1>
                <button
                    onClick={() => navigate("/users")}
                    className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition"
                >
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* User Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden md:col-span-2">
                    <div className="bg-primary p-4 border-b border-primary">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <User size={20} className="text-white" />
                            User Information
                        </h3>
                    </div>
                    
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                    placeholder="Enter full name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                    placeholder="Enter email address"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Role</label>
                            <div className="relative">
                                <Shield className="absolute left-3 top-3 text-gray-400" size={18} />
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition appearance-none bg-white"
                                >
                                    <option>Admin</option>
                                    <option>Pharmacist</option>
                                    <option>Staff</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition bg-white"
                            >
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                        </div>
                         
                         <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                    placeholder="Enter phone number"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                    placeholder={isEdit ? "Leave blank to keep current" : "Enter password"}
                                    required={!isEdit}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 flex justify-end gap-4 mt-4">
                    <button
                        type="button"
                        onClick={() => navigate("/users")}
                        className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-primary hover:bg-secondary text-white rounded-lg font-medium shadow-sm hover:shadow transition flex items-center gap-2"
                    >
                        <Save size={20} />
                        Save User
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UserForm;
