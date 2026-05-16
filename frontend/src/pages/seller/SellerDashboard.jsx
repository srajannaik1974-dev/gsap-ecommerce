import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { 
    LayoutDashboard, 
    Plus, 
    ShoppingBag, 
    Eye, 
    Heart, 
    MessageCircle, 
    TrendingUp, 
    Clock, 
    ArrowRight,
    Package,
    ChevronRight,
    MoreHorizontal,
    Edit2,
    Trash2
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const SellerDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalViews: 0,
        totalLikes: 0,
        totalReviews: 0,
        pendingOrders: 0,
        totalSales: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [myProducts, setMyProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsRes, ordersRes, productsRes] = await Promise.all([
                    api.get('/products/seller/stats'),
                    api.get('/orders/seller/me'),
                    api.get('/products/seller/me')
                ]);
                
                setStats(prev => ({
                    ...prev,
                    ...statsRes.data.data,
                    pendingOrders: ordersRes.data.data.filter(o => o.orderStatus === 'Processing').length,
                    totalSales: ordersRes.data.data.reduce((acc, curr) => acc + curr.totalPrice, 0)
                }));
                
                setRecentOrders(ordersRes.data.data.slice(0, 5));
                setMyProducts(productsRes.data.data.slice(0, 5));
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color, trend }) => (
        <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-md ${color} bg-opacity-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon size={24} className={color.replace('bg-', 'text-')} />
                </div>
                {trend && (
                    <div className="flex items-center gap-1 text-green-500 font-bold text-xs">
                        <TrendingUp size={14} />
                        {trend}%
                    </div>
                )}
            </div>
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
                <h3 className="text-3xl font-black text-secondary tracking-tight">
                    {typeof value === 'number' && value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value}
                </h3>
            </div>
        </div>
    );

    if (loading) return (
        <div className="container mx-auto px-4 pt-32 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500 font-bold">Loading your business insights...</p>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-4xl font-black text-secondary tracking-tighter mb-2">Seller Dashboard</h1>
                        <p className="text-gray-500 font-medium">Manage your products, track orders and grow your business.</p>
                    </div>
                    <div className="flex gap-4">
                        <Link 
                            to="/seller/products" 
                            className="bg-white text-secondary border-2 border-gray-100 px-8 py-4 rounded-md font-black shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                        >
                            <Package size={20} />
                            Manage Inventory
                        </Link>
                        <Link 
                            to="/seller/add-product" 
                            className="bg-primary text-white px-8 py-4 rounded-md font-black shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus size={20} strokeWidth={3} />
                            Add New Product
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard title="Total Views" value={stats.totalViews} icon={Eye} color="bg-blue-500" trend={12.5} />
                    <Link to="/seller/products">
                        <StatCard title="Total Products" value={stats.totalProducts} icon={Package} color="bg-rose-500" />
                    </Link>
                    <Link to="/seller/orders">
                        <StatCard title="Active Orders" value={stats.pendingOrders} icon={ShoppingBag} color="bg-amber-500" />
                    </Link>
                    <StatCard title="Total Revenue" value={`₹${stats.totalSales}`} icon={TrendingUp} color="bg-emerald-500" trend={24.1} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Orders */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                                <h3 className="text-xl font-black text-secondary flex items-center gap-2">
                                    <Clock size={20} className="text-primary" />
                                    Recent Orders
                                </h3>
                                <Link to="/seller/orders" className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                                    View All <ArrowRight size={14} />
                                </Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                                        <tr>
                                            <th className="px-6 py-4 text-left">Order ID</th>
                                            <th className="px-6 py-4 text-left">Customer</th>
                                            <th className="px-6 py-4 text-left">Product</th>
                                            <th className="px-6 py-4 text-left">Amount</th>
                                            <th className="px-6 py-4 text-left">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {recentOrders.length > 0 ? recentOrders.map((order) => (
                                            <tr key={order._id} className="hover:bg-gray-50 transition-colors group">
                                                <td className="px-6 py-4 font-bold text-xs text-gray-400">#{order._id.slice(-6).toUpperCase()}</td>
                                                <td className="px-6 py-4">
                                                    <p className="font-bold text-secondary text-sm">{order.shippingInfo.address.split(',')[0]}</p>
                                                    <p className="text-[10px] text-gray-400 font-medium">{order.shippingInfo.city}</p>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden">
                                                            <img src={order.orderItems[0].image} alt="" className="w-full h-full object-cover" />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-secondary text-sm truncate max-w-[150px]">{order.orderItems[0].name}</p>
                                                            {order.orderItems.length > 1 && <p className="text-[10px] text-primary font-bold">+{order.orderItems.length - 1} more items</p>}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-black text-secondary">₹{order.totalPrice}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                                        order.orderStatus === 'Delivered' ? 'bg-green-100 text-green-600' : 
                                                        order.orderStatus === 'Processing' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                        {order.orderStatus}
                                                    </span>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-10 text-center text-gray-400 font-bold">No orders yet. Start promoting your products!</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* My Products Quick Management */}
                        <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                                <h3 className="text-xl font-black text-secondary flex items-center gap-2">
                                    <Package size={20} className="text-primary" />
                                    Active Listings
                                </h3>
                                <Link to="/seller/products" className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                                    Manage All <ArrowRight size={14} />
                                </Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                                        <tr>
                                            <th className="px-6 py-4">Product</th>
                                            <th className="px-6 py-4">Stock</th>
                                            <th className="px-6 py-4">Price</th>
                                            <th className="px-6 py-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {myProducts.map(p => (
                                            <tr key={p._id} className="hover:bg-gray-50 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img src={p.images[0]?.url} className="w-10 h-10 rounded-md object-cover" alt="" />
                                                        <span className="font-bold text-sm text-secondary truncate max-w-[120px]">{p.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-xs text-gray-500">{p.stock}</td>
                                                <td className="px-6 py-4 font-black text-secondary text-xs">₹{p.price}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link to={`/seller/edit-product/${p._id}`} className="p-1.5 hover:bg-blue-50 text-gray-400 hover:text-blue-500 rounded-md transition-all">
                                                            <Edit2 size={16} />
                                                        </Link>
                                                        <button 
                                                            onClick={async () => {
                                                                if(window.confirm('Delete this product?')) {
                                                                    try {
                                                                        await api.delete(`/products/${p._id}`);
                                                                        setMyProducts(myProducts.filter(item => item._id !== p._id));
                                                                        toast.success('Product deleted');
                                                                    } catch (err) { toast.error('Error deleting'); }
                                                                }
                                                            }}
                                                            className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-md transition-all"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats / Sidebar */}
                    <div className="space-y-6">
                        {/* Engagement */}
                        <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-xl font-black text-secondary mb-6 flex items-center gap-2">
                                <MessageCircle size={20} className="text-primary" />
                                Engagement
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
                                            <Eye size={18} />
                                        </div>
                                        <span className="text-sm font-bold text-gray-600">Views</span>
                                    </div>
                                    <span className="font-black text-secondary">{stats.totalViews}</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-rose-100 text-rose-600 rounded-xl">
                                            <Heart size={18} />
                                        </div>
                                        <span className="text-sm font-bold text-gray-600">Likes</span>
                                    </div>
                                    <span className="font-black text-secondary">{stats.totalLikes}</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
                                            <MessageCircle size={18} />
                                        </div>
                                        <span className="text-sm font-bold text-gray-600">Comments</span>
                                    </div>
                                    <span className="font-black text-secondary">{stats.totalReviews}</span>
                                </div>
                            </div>
                            <Link to="/seller/reviews" className="w-full mt-6 flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-600 font-black text-sm rounded-md hover:bg-gray-100 transition-colors">
                                View Customer Feedback <ChevronRight size={16} />
                            </Link>
                        </div>

                        {/* Inventory Quick Link */}
                        <div className="bg-secondary text-white rounded-lg p-6 shadow-xl shadow-secondary/20 relative overflow-hidden group">
                            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                <Package size={120} />
                            </div>
                            <h3 className="text-xl font-black mb-2 relative z-10">Manage Inventory</h3>
                            <p className="text-white/60 text-sm mb-6 relative z-10 font-medium">You have {stats.totalProducts} active products listed.</p>
                            <Link to="/products" className="bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-3 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-all relative z-10 border border-white/10">
                                View Marketplace <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerDashboard;
