import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { 
    Plus, 
    Image as ImageIcon, 
    Tag, 
    IndianRupee, 
    Layers, 
    ArrowLeft,
    CheckCircle2,
    Package,
    AlignLeft
} from 'lucide-react';

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        mrp: '',
        price: '',
        category: '',
        stock: '',
        imageUrl: '' // Simple URL input for demo
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const categories = ['Fashion', 'Electronics', 'Home Decor', 'Beauty', 'Kitchen', 'Footwear'];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Prepare the payload to match Product model structure
            const payload = {
                ...formData,
                images: [
                    {
                        public_id: `prod_${Date.now()}`,
                        url: formData.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
                    }
                ]
            };

            await api.post('/products', payload);
            toast.success('Product added successfully! 🌱', {
                style: {
                    borderRadius: '16px',
                    background: '#1e293b',
                    color: '#fff',
                    fontWeight: 'bold'
                }
            });
            navigate('/seller/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error adding product');
        } finally {
            setLoading(false);
        }
    };

    const InputField = ({ label, name, type = 'text', placeholder, icon: Icon, required = true }) => (
        <div className="space-y-2">
            <label className="text-xs font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                <Icon size={14} className="text-primary" />
                {label}
            </label>
            <div className="relative group">
                <input 
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    required={required}
                    placeholder={placeholder}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all duration-300 text-sm font-medium"
                />
            </div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Back Button */}
                <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-500 font-bold hover:text-primary transition-colors mb-8 group"
                >
                    <div className="p-2 bg-white rounded-xl border border-gray-100 group-hover:border-primary/20 group-hover:bg-primary/5 transition-all">
                        <ArrowLeft size={18} />
                    </div>
                    Back to Dashboard
                </button>

                <div className="bg-white rounded-lg border border-gray-100 shadow-xl shadow-primary/5 overflow-hidden">
                    <div className="p-8 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-16 h-16 bg-primary/10 rounded-md flex items-center justify-center">
                                <Package size={32} className="text-primary" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black text-secondary tracking-tighter">Add New Product</h1>
                                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">List your product on GSAP</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Basic Info */}
                                <div className="space-y-6 md:col-span-2">
                                    <h3 className="text-lg font-black text-secondary border-l-4 border-primary pl-4">Basic Information</h3>
                                    <InputField label="Product Name" name="name" placeholder="e.g. Premium Cotton T-Shirt" icon={Tag} />
                                    
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                                            <AlignLeft size={14} className="text-primary" />
                                            Description
                                        </label>
                                        <textarea 
                                            name="description"
                                            value={formData.description}
                                            onChange={handleChange}
                                            required
                                            rows="4"
                                            placeholder="Write a compelling description for your product..."
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all duration-300 text-sm font-medium resize-none"
                                        />
                                    </div>
                                </div>

                                {/* Pricing & Inventory */}
                                <div className="space-y-6">
                                    <h3 className="text-lg font-black text-secondary border-l-4 border-amber-500 pl-4">Pricing</h3>
                                    <InputField label="MRP (Original Price)" name="mrp" type="number" placeholder="₹0.00" icon={IndianRupee} />
                                    <InputField label="Sale Price" name="price" type="number" placeholder="₹0.00" icon={IndianRupee} />
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-lg font-black text-secondary border-l-4 border-blue-500 pl-4">Inventory</h3>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                                            <Layers size={14} className="text-primary" />
                                            Category
                                        </label>
                                        <select 
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all duration-300 text-sm font-bold text-gray-700"
                                        >
                                            <option value="">Select Category</option>
                                            {categories.map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <InputField label="Available Stock" name="stock" type="number" placeholder="0" icon={Package} />
                                </div>

                                {/* Media */}
                                <div className="space-y-6 md:col-span-2">
                                    <h3 className="text-lg font-black text-secondary border-l-4 border-emerald-500 pl-4">Product Image</h3>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <label className="text-xs font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                                                <ImageIcon size={14} className="text-primary" />
                                                Upload Photo
                                            </label>
                                            <div className="relative">
                                                <input 
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={async (e) => {
                                                        const file = e.target.files[0];
                                                        if (!file) return;

                                                        const uploadData = new FormData();
                                                        uploadData.append('image', file);
                                                        
                                                        const toastId = toast.loading('Uploading image...');
                                                        try {
                                                            const { data } = await api.post('/upload/image', uploadData);
                                                            setFormData({ ...formData, imageUrl: data.imageUrl });
                                                            toast.success('Image uploaded!', { id: toastId });
                                                        } catch (error) {
                                                            toast.error('Upload failed', { id: toastId });
                                                        }
                                                    }}
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                />
                                                <div className="w-full py-4 px-6 bg-gray-50 border-2 border-dashed border-gray-100 rounded-lg flex items-center justify-center gap-3 text-gray-400 font-bold text-sm group-hover:border-primary/20 transition-all">
                                                    <Plus size={20} />
                                                    <span>Choose local file</span>
                                                </div>
                                            </div>
                                            <div className="relative">
                                                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                                                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest text-gray-400">
                                                    <span className="bg-white px-4">OR USE URL</span>
                                                </div>
                                            </div>
                                            <InputField label="Image URL" name="imageUrl" placeholder="Paste image URL here" icon={ImageIcon} required={false} />
                                        </div>

                                        <div className="relative w-full aspect-video bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex items-center justify-center group">
                                            {formData.imageUrl ? (
                                                <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="text-center space-y-2 opacity-20 group-hover:opacity-40 transition-opacity">
                                                    <ImageIcon size={48} className="mx-auto" />
                                                    <p className="text-[10px] font-black uppercase tracking-widest">Preview Area</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 border-t border-gray-50">
                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-primary text-white py-5 rounded-md font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
                                >
                                    {loading ? (
                                        <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <CheckCircle2 size={24} />
                                            Publish Product
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;
