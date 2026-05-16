import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { 
    ShoppingBag, 
    ArrowLeft, 
    ChevronRight, 
    MapPin, 
    Phone, 
    User,
    Calendar,
    CreditCard
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SellerOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/seller/me');
                setOrders(data.data);
            } catch (error) {
                console.error("Error fetching seller orders", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const StatusBadge = ({ status }) => {
        const styles = {
            'Delivered': 'bg-green-100 text-green-600',
            'Processing': 'bg-blue-100 text-blue-600',
            'Shipped': 'bg-purple-100 text-purple-600',
            'Cancelled': 'bg-red-100 text-red-600'
        };
        return (
            <span className={`px-4 py-1.5 rounded-md text-[10px] font-black uppercase tracking-[0.2em] ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
                {status}
            </span>
        );
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await api.put(`/orders/seller/update/${orderId}`, { status: newStatus });
            setOrders(orders.map(o => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
            toast.success(`Order updated to ${newStatus}`, {
                style: { borderRadius: '8px', background: '#1A1A1A', color: '#fff' }
            });
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

    if (loading) return (
        <div className="container mx-auto px-4 pt-32 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500 font-bold">Retrieving your orders...</p>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={() => navigate('/seller/dashboard')}
                            className="p-3 bg-white rounded-md border border-gray-100 text-gray-500 hover:text-primary transition-all shadow-sm"
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <div>
                            <h1 className="text-4xl font-black text-secondary tracking-tighter mb-2">Order Management</h1>
                            <p className="text-gray-400 font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                                <ShoppingBag size={14} className="text-primary" />
                                {orders.length} total orders received
                            </p>
                        </div>
                    </div>
                </div>

                {orders.length > 0 ? (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                                <div className="p-8">
                                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                                        {/* Order Info */}
                                        <div className="flex-1 space-y-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-sm">ID: {order._id.toUpperCase()}</span>
                                                    <StatusBadge status={order.orderStatus} />
                                                </div>
                                                <p className="text-gray-400 text-xs font-bold flex items-center gap-1">
                                                    <Calendar size={14} />
                                                    {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                </p>
                                            </div>

                                            {/* Products In This Order */}
                                            <div className="space-y-4">
                                                {order.orderItems.map((item, idx) => (
                                                    <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-transparent group-hover:border-primary/5 transition-all">
                                                        <div className="w-20 h-20 bg-white rounded-md overflow-hidden border border-gray-100 flex-shrink-0 shadow-sm">
                                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="font-black text-secondary text-base truncate">{item.name}</h4>
                                                            <div className="flex items-center gap-4 mt-1">
                                                                <p className="text-primary font-black">₹{item.price}</p>
                                                                <span className="text-gray-300 font-black">×</span>
                                                                <p className="text-gray-500 font-bold">Qty: {item.quantity}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Subtotal</p>
                                                            <p className="font-black text-secondary">₹{item.price * item.quantity}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Customer & Shipping Info */}
                                        <div className="lg:w-80 lg:border-l border-gray-50 lg:pl-8 space-y-6">
                                            <div className="space-y-4">
                                                <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Shipping Details</h5>
                                                <div className="space-y-3">
                                                    <div className="flex gap-3 text-sm font-medium text-gray-600">
                                                        <MapPin size={18} className="text-gray-400 flex-shrink-0" />
                                                        <span>{order.shippingInfo.address}, {order.shippingInfo.city}, {order.shippingInfo.state} - {order.shippingInfo.zipCode}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                                                        <Phone size={18} className="text-gray-400 flex-shrink-0" />
                                                        <span>+91 {order.shippingInfo.phoneNo}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4 pt-6 border-t border-gray-50">
                                                <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Payment</h5>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                                                        <CreditCard size={16} />
                                                        {order.paymentInfo.method}
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-sm text-[10px] font-black uppercase ${order.paymentInfo.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                                                        {order.paymentInfo.status}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="pt-6 border-t border-gray-50">
                                                <div className="relative group/status">
                                                    <button className="w-full bg-secondary text-white py-4 rounded-md font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary transition-colors">
                                                        Manage Status <ChevronRight size={16} />
                                                    </button>
                                                    <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-100 rounded-lg shadow-xl p-1 opacity-0 invisible group-hover/status:opacity-100 group-hover/status:visible transition-all z-20">
                                                        {['Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => (
                                                            <button 
                                                                key={status}
                                                                onClick={() => updateStatus(order._id, status)}
                                                                className="w-full text-left px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 hover:text-primary rounded-md transition-colors"
                                                            >
                                                                Mark as {status}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-lg p-20 text-center border border-gray-100 shadow-sm">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag size={48} className="text-gray-200" />
                        </div>
                        <h2 className="text-3xl font-black text-secondary mb-4">No orders received yet</h2>
                        <p className="text-gray-400 font-medium max-w-md mx-auto">Once customers start purchasing your products, their orders will appear here for you to fulfill.</p>
                        <button 
                            onClick={() => navigate('/products')}
                            className="mt-10 bg-primary/5 text-primary px-8 py-3 rounded-md font-black hover:bg-primary hover:text-white transition-all"
                        >
                            Promote Products
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellerOrders;
