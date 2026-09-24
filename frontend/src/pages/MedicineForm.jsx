import { useState, useEffect, useRef } from 'react';
import { Upload, Save, X, Pill, FileText, DollarSign, Calendar, Boxes, Truck, ImagePlus, CheckCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const MedicineForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        name: '', brand: '', category: '', batchNumber: '',
        expiryDate: '', quantity: '', unitPrice: '', supplier: '', description: ''
    });
    const [imagePreview, setImagePreview] = useState(null); // base64 or existing URL
    const [imageName, setImageName]     = useState('');
    const [dragOver, setDragOver]       = useState(false);

    useEffect(() => {
        if (id) fetchMedicineDetails();
    }, [id]);

    const fetchMedicineDetails = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };
            const { data } = await axios.get(`http://localhost:5000/api/medicines/${id}`, config);
            if (data.expiryDate) {
                data.expiryDate = new Date(data.expiryDate).toISOString().split('T')[0];
            }
            setFormData(data);
            if (data.image) setImagePreview(data.image);
        } catch (error) {
            console.error('Error fetching medicine details', error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Convert a File to base64 string
    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload  = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const processFile = async (file) => {
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file (PNG, JPG, GIF, SVG).');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5MB.');
            return;
        }
        const base64 = await fileToBase64(file);
        setImagePreview(base64);
        setImageName(file.name);
        setFormData(prev => ({ ...prev, image: base64 }));
    };

    const handleFileChange = (e) => {
        processFile(e.target.files[0]);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        processFile(e.dataTransfer.files[0]);
    };

    const handleRemoveImage = (e) => {
        e.stopPropagation();
        setImagePreview(null);
        setImageName('');
        setFormData(prev => ({ ...prev, image: '' }));
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo?.token}`,
                },
            };
            if (id) {
                await axios.put(`http://localhost:5000/api/medicines/${id}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/medicines', formData, config);
            }
            navigate('/medicines');
        } catch (error) {
            console.error('Error saving medicine', error);
            alert(error.response?.data?.message || 'Failed to save medicine. Make sure you are logged in.');
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">{id ? 'Update Medicine' : 'Add New Medicine'}</h1>
                <button onClick={() => navigate('/medicines')} className="text-gray-500 hover:text-gray-700">
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Basic Details */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Pill className="text-primary" size={20} />
                            Generic Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 font-medium mb-2">Medicine Name</label>
                                <input name="name" type="text" placeholder="e.g. Paracetamol 500mg" value={formData.name} onChange={handleChange} className="w-full input-field" required />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Brand / Manufacturer</label>
                                <input name="brand" type="text" placeholder="e.g. GSK" value={formData.brand} onChange={handleChange} className="w-full input-field" required />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Category</label>
                                <select name="category" value={formData.category} onChange={handleChange} className="w-full input-field" required>
                                    <option value="">Select Category</option>
                                    <option>Tablet</option>
                                    <option>Syrup</option>
                                    <option>Injection</option>
                                    <option>Ointment</option>
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 font-medium mb-2">Description</label>
                                <textarea
                                    name="description"
                                    rows="3"
                                    placeholder="Enter medicine description..."
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="w-full input-field"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <ImagePlus className="text-primary" size={20} />
                            Medicine Image
                        </h2>

                        {imagePreview ? (
                            /* Preview State */
                            <div className="relative rounded-lg overflow-hidden border-2 border-teal-400 bg-teal-50">
                                <img
                                    src={imagePreview}
                                    alt="Medicine preview"
                                    className="w-full max-h-56 object-contain p-2"
                                />
                                <div className="flex items-center justify-between px-4 py-2 bg-teal-100 border-t border-teal-200">
                                    <span className="flex items-center gap-2 text-teal-700 text-sm font-medium">
                                        <CheckCircle size={16} />
                                        {imageName || 'Image loaded'}
                                    </span>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="text-xs px-3 py-1 bg-white border border-teal-400 text-teal-700 rounded-md hover:bg-teal-50 transition"
                                        >
                                            Change
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleRemoveImage}
                                            className="text-xs px-3 py-1 bg-white border border-red-300 text-red-500 rounded-md hover:bg-red-50 transition"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* Drop Zone State */
                            <div
                                role="button"
                                tabIndex={0}
                                onClick={() => fileInputRef.current?.click()}
                                onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
                                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                                onDragLeave={() => setDragOver(false)}
                                onDrop={handleDrop}
                                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-gray-500 cursor-pointer transition
                                    ${dragOver ? 'border-primary bg-teal-50 scale-[1.01]' : 'border-gray-300 hover:border-primary hover:bg-teal-50'}`}
                            >
                                <div className={`p-4 rounded-full transition ${dragOver ? 'bg-white' : 'bg-gray-100 group-hover:bg-white'}`}>
                                    <Upload size={32} className={`transition ${dragOver ? 'text-primary' : 'text-gray-400'}`} />
                                </div>
                                <span className="mt-4 font-medium text-gray-600">
                                    {dragOver ? 'Drop image here' : 'Click to upload or drag & drop'}
                                </span>
                                <span className="text-xs text-gray-400 mt-1">PNG, JPG, GIF or SVG — max 5MB</span>
                            </div>
                        )}

                        {/* Hidden file input */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </div>
                </div>

                {/* Right Column - Inventory & Pricing */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Boxes className="text-primary" size={20} />
                            Inventory Details
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Batch Number</label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input name="batchNumber" type="text" placeholder="BATCH-001" value={formData.batchNumber} onChange={handleChange} className="w-full input-field pl-10" required />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Stock Quantity</label>
                                <div className="relative">
                                    <Boxes className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input name="quantity" type="number" placeholder="0" value={formData.quantity} onChange={handleChange} className="w-full input-field pl-10" required />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Expiry Date</label>
                                <div className="relative">
                                    <input name="expiryDate" type="date" value={formData.expiryDate} onChange={handleChange} className="w-full input-field" required />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <DollarSign className="text-primary" size={20} />
                            Pricing & Supplier
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Unit Price ($)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input name="unitPrice" type="number" step="0.01" placeholder="0.00" value={formData.unitPrice} onChange={handleChange} className="w-full input-field pl-10" required />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Supplier</label>
                                <div className="relative">
                                    <Truck className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <select name="supplier" value={formData.supplier} onChange={handleChange} className="w-full input-field pl-10 appearance-none bg-white">
                                        <option value="">Select Supplier</option>
                                        <option>Pharma Inc.</option>
                                        <option>MediCorp Ltd.</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-2">
                        <button type="button" onClick={() => navigate('/medicines')} className="btn-secondary flex-1">Cancel</button>
                        <button type="submit" className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-secondary transition font-bold flex justify-center items-center gap-2">
                            <Save size={20} />
                            {id ? 'Update' : 'Save'} Medicine
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default MedicineForm;
