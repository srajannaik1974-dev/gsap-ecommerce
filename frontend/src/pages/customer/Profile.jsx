import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { 
    User, 
    Mail, 
    Shield, 
    ShoppingBag, 
    LogOut, 
    MapPin, 
    Calendar,
    ChevronRight,
    ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMyOrders = async () => {
            try {
                const { data } = await api.get('/orders/me');
                setOrders(data.data);
            } catch (error) {
                console.error("Error fetching orders", error);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchMyOrders();
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    const StatusBadge = ({ status }) => {
        const styles = {
            'Delivered': 'bg-green-100 text-green-600',
            'Processing': 'bg-blue-100 text-blue-600',
            'Shipped': 'bg-purple-100 text-purple-600',
            'Cancelled': 'bg-red-100 text-red-600'
        };
        return (
            <span className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Sidebar - Profile Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                            <div className="maroon-gradient h-24"></div>
                            <div className="px-6 pb-8 -mt-12 text-center">
                                <div className="inline-block p-1 bg-white rounded-full shadow-xl mb-4">
                                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-50">
                                        <img 
                                            src={user.avatar || '/default_avatar.png'} 
                                            alt={user.name} 
                                            className="w-full h-full object-cover"
                                            onError={(e) => { e.target.src = '/default_avatar.png' }}
                                        />
                                    </div>
                                </div>
                                <h2 className="text-2xl font-black text-secondary mb-1">{user.name}</h2>
                                <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em] mb-6">{user.role}</p>
                                
                                <div className="space-y-3 text-left">
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                                        <Mail size={16} className="text-primary" />
                                        <span className="font-medium truncate">{user.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                                        <Shield size={16} className="text-primary" />
                                        <span className="font-medium">Account Verified</span>
                                    </div>
                                </div>

                                <button 
                                    onClick={handleLogout}
                                    className="w-full mt-8 flex items-center justify-center gap-2 py-4 bg-gray-50 text-red-500 font-black text-xs uppercase tracking-widest rounded-lg hover:bg-red-50 transition-colors"
                                >
                                    <LogOut size={16} /> Sign Out
                                </button>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-secondary text-white rounded-lg p-6 shadow-xl shadow-secondary/20 relative overflow-hidden">
                            <div className="relative z-10">
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Shopping Power</p>
                                <h3 className="text-3xl font-black mb-4">₹{orders.reduce((acc, o) => acc + o.totalPrice, 0).toLocaleString()}</h3>
                                <p className="text-xs font-medium opacity-80">Total spent across {orders.length} orders on GSAP.</p>
                            </div>
                            <div className="absolute -right-4 -bottom-4 opacity-10">
                                <ShoppingBag size={120} />
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Order History */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-2xl font-black text-secondary flex items-center gap-3">
                                <ShoppingBag className="text-primary" />
                                My Order History
                            </h3>
                        </div>

                        {loading ? (
                            <div className="bg-white rounded-lg p-20 text-center border border-gray-100">
                                <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
                            </div>
                        ) : orders.length > 0 ? (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order._id} className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                                        <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-50">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-gray-50 rounded-lg text-primary">
                                                    <ShoppingBag size={20} />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Order ID: {order._id.slice(-8).toUpperCase()}</p>
                                                    <div className="flex items-center gap-3">
                                                        <span className="font-black text-secondary">₹{order.totalPrice.toLocaleString()}</span>
                                                        <StatusBadge status={order.orderStatus} />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs font-bold text-gray-400">
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={14} />
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </div>
                                                <button className="p-2 hover:bg-gray-50 rounded-md text-primary transition-colors">
                                                    <ChevronRight size={20} />
                                                </button>
                                            </div>
                                        </div>
                                        
                                        {/* Preview of Items */}
                                        <div className="p-5 bg-gray-50/50 flex gap-4 overflow-x-auto">
                                            {order.orderItems.map((item, i) => (
                                                <div key={i} className="flex-shrink-0 w-16 h-16 rounded-md border border-white shadow-sm overflow-hidden bg-white">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                            ))}
                                            {order.orderItems.length > 4 && (
                                                <div className="flex-shrink-0 w-16 h-16 rounded-md border border-dashed border-gray-200 flex items-center justify-center text-[10px] font-black text-gray-400 uppercase">
                                                    +{order.orderItems.length - 4} more
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg p-20 text-center border border-gray-100 shadow-sm">
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
                                    <ShoppingBag size={40} />
                                </div>
                                <h4 className="text-xl font-black text-secondary mb-2">No orders yet</h4>
                                <p className="text-gray-400 text-sm font-medium mb-8">Start shopping from your favorite local sellers to see your orders here.</p>
                                <button 
                                    onClick={() => navigate('/products')}
                                    className="px-8 py-3 bg-primary text-white font-black text-xs uppercase tracking-widest rounded-lg shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                                >
                                    Browse Marketplace
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
