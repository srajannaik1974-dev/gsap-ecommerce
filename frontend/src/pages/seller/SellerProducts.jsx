import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { 
    Package, 
    Edit2, 
    Trash2, 
    Plus, 
    Search,
    Eye,
    TrendingUp,
    MoreHorizontal,
    ArrowLeft
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const SellerProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products/seller/me');
                setProducts(data.data);
            } catch (error) {
                console.error("Error fetching products", error);
                toast.error("Failed to load products");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter(p => p._id !== id));
            toast.success("Product deleted successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Delete failed");
        }
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="container mx-auto px-4 pt-32 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => navigate('/seller/dashboard')}
                            className="p-3 bg-white rounded-md border border-gray-100 text-gray-500 hover:text-primary transition-all"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h1 className="text-3xl font-black text-secondary tracking-tighter mb-1">My Inventory</h1>
                            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">{products.length} Products Listed</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
                            <input 
                                type="text"
                                placeholder="Search inventory..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-md focus:ring-4 focus:ring-primary/5 outline-none transition-all text-sm font-medium w-64"
                            />
                        </div>
                        <Link 
                            to="/seller/add-product"
                            className="bg-primary text-white px-6 py-3 rounded-md font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-all"
                        >
                            <Plus size={18} /> Add New
                        </Link>
                    </div>
                </div>

                {/* Product Table */}
                <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    <th className="px-6 py-5">Product Info</th>
                                    <th className="px-6 py-5">Category</th>
                                    <th className="px-6 py-5">Pricing</th>
                                    <th className="px-6 py-5">Inventory</th>
                                    <th className="px-6 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredProducts.map((product) => (
                                    <tr key={product._id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                                                    <img src={product.images[0]?.url} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-black text-secondary text-sm mb-1">{product.name}</p>
                                                    <div className="flex items-center gap-3">
                                                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase">
                                                            <Eye size={10} /> {product.views || 0}
                                                        </span>
                                                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 uppercase">
                                                            <TrendingUp size={10} /> High Demand
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest">
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-black text-secondary">₹{product.price}</p>
                                            <p className="text-[10px] text-gray-400 line-through">₹{product.mrp}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                                <span className="font-bold text-sm text-secondary">{product.stock} in stock</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button 
                                                    onClick={() => navigate(`/seller/edit-product/${product._id}`)}
                                                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-colors rounded-md"
                                                    title="Edit Product"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(product._id)}
                                                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors rounded-md"
                                                    title="Delete Product"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {filteredProducts.length === 0 && (
                    <div className="py-20 text-center bg-white rounded-lg border border-gray-100 mt-6">
                        <Package size={48} className="mx-auto text-gray-200 mb-4" />
                        <h3 className="text-xl font-black text-secondary">No products found</h3>
                        <p className="text-gray-400 text-sm mt-1">Try adjusting your search or add a new listing.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellerProducts;
