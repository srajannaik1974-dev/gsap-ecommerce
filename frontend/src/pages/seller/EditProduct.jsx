import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { 
    Save, 
    Image as ImageIcon, 
    Tag, 
    IndianRupee, 
    Layers, 
    ArrowLeft,
    CheckCircle2,
    Package,
    AlignLeft,
    Plus
} from 'lucide-react';

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        mrp: '',
        price: '',
        category: '',
        stock: '',
        imageUrl: ''
    });

    const categories = ['Fashion', 'Electronics', 'Home Decor', 'Beauty', 'Kitchen', 'Footwear'];

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                const p = data.data;
                setFormData({
                    name: p.name,
                    description: p.description,
                    mrp: p.mrp,
                    price: p.price,
                    category: p.category,
                    stock: p.stock,
                    imageUrl: p.images[0]?.url || ''
                });
            } catch (error) {
                toast.error("Failed to load product details");
                navigate('/seller/dashboard');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUpdating(true);

        try {
            const payload = {
                ...formData,
                images: [
                    {
                        public_id: `prod_${Date.now()}`,
                        url: formData.imageUrl
                    }
                ]
            };

            await api.put(`/products/${id}`, payload);
            toast.success('Product updated successfully! ✨');
            navigate('/seller/products');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error updating product');
        } finally {
            setUpdating(false);
        }
    };

    const InputField = ({ label, name, type = 'text', placeholder, icon: Icon, required = true }) => (
        <div className="space-y-2">
            <label className="text-xs font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                <Icon size={14} className="text-primary" />
                {label}
            </label>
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
    );

    if (loading) return (
        <div className="container mx-auto px-4 pt-32 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-500 font-bold hover:text-primary transition-colors mb-8 group"
                >
                    <ArrowLeft size={18} /> Back to Inventory
                </button>

                <div className="bg-white rounded-lg border border-gray-100 shadow-xl overflow-hidden">
                    <div className="p-8 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-16 h-16 bg-blue-50 rounded-md flex items-center justify-center">
                                <Package size={32} className="text-blue-500" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black text-secondary tracking-tighter">Edit Product</h1>
                                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Update your listing details</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6 md:col-span-2">
                                    <InputField label="Product Name" name="name" icon={Tag} />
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
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all text-sm font-medium resize-none"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <InputField label="MRP" name="mrp" type="number" icon={IndianRupee} />
                                    <InputField label="Sale Price" name="price" type="number" icon={IndianRupee} />
                                </div>

                                <div className="space-y-6">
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
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white outline-none transition-all text-sm font-bold text-gray-700"
                                        >
                                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                        </select>
                                    </div>
                                    <InputField label="Stock" name="stock" type="number" icon={Package} />
                                </div>

                                <div className="space-y-6 md:col-span-2">
                                    <h3 className="text-lg font-black text-secondary border-l-4 border-emerald-500 pl-4">Media Management</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <div className="relative">
                                                <input 
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={async (e) => {
                                                        const file = e.target.files[0];
                                                        if (!file) return;
                                                        const uploadData = new FormData();
                                                        uploadData.append('image', file);
                                                        const tid = toast.loading('Uploading new image...');
                                                        try {
                                                            const { data } = await api.post('/upload/image', uploadData);
                                                            setFormData({ ...formData, imageUrl: data.imageUrl });
                                                            toast.success('Uploaded!', { id: tid });
                                                        } catch (error) {
                                                            toast.error('Upload failed', { id: tid });
                                                        }
                                                    }}
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                />
                                                <div className="w-full py-4 px-6 bg-gray-50 border-2 border-dashed border-gray-100 rounded-lg flex items-center justify-center gap-3 text-gray-400 font-bold text-sm">
                                                    <Plus size={20} />
                                                    <span>Change Product Photo</span>
                                                </div>
                                            </div>
                                            <InputField label="Or Update URL" name="imageUrl" icon={ImageIcon} required={false} />
                                        </div>
                                        <div className="relative w-full aspect-video bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                                            {formData.imageUrl && <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button 
                                type="submit"
                                disabled={updating}
                                className="w-full bg-secondary text-white py-5 rounded-md font-black shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-3 text-lg"
                            >
                                {updating ? <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div> : <><Save size={24} /> Save Changes</>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditProduct;
