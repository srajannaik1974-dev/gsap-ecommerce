import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { 
    Users, 
    ShoppingBag, 
    DollarSign, 
    Package, 
    ArrowUpRight, 
    TrendingUp,
    Shield,
    CheckCircle,
    XCircle,
    MoreHorizontal,
    Trash2
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalSellers: 0,
        totalCustomers: 0,
        totalRevenue: 0
    });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [statsRes, usersRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/users')
                ]);
                setStats(statsRes.data.data);
                setUsers(usersRes.data.data);
            } catch (error) {
                console.error("Error fetching admin data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color, trend }) => (
        <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-md ${color} bg-opacity-10 text-secondary transition-transform group-hover:scale-110`}>
                    <Icon size={24} className={color.replace('bg-', 'text-')} />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-sm">
                    <TrendingUp size={10} /> +{trend}%
                </div>
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{title}</p>
            <h3 className="text-3xl font-black text-secondary">
                {typeof value === 'number' && title.includes('Revenue') ? `₹${value.toLocaleString()}` : value}
            </h3>
        </div>
    );

    if (loading) return (
        <div className="container mx-auto px-4 pt-32 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-secondary tracking-tighter mb-2 flex items-center gap-3">
                            <Shield className="text-primary" /> Admin Control
                        </h1>
                        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Platform-wide overview and management</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden md:block">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Platform Status</p>
                            <p className="text-sm font-black text-emerald-500 flex items-center justify-end gap-2">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Operational
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard title="Total Revenue" value={stats.totalRevenue} icon={DollarSign} color="bg-emerald-500" trend="12.5" />
                    <StatCard title="Active Sellers" value={stats.totalSellers} icon={Users} color="bg-blue-500" trend="8.2" />
                    <StatCard title="Total Orders" value={stats.totalOrders} icon={ShoppingBag} color="bg-primary" trend="15.1" />
                    <StatCard title="Global Products" value={stats.totalProducts} icon={Package} color="bg-amber-500" trend="4.4" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* User Management Table */}
                    <div className="lg:col-span-2 bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                            <h3 className="text-xl font-black text-secondary">User Management</h3>
                            <button className="text-xs font-black text-primary hover:underline uppercase tracking-widest">View All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        <th className="px-6 py-4">User</th>
                                        <th className="px-6 py-4">Role</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {users.slice(0, 10).map((u) => (
                                        <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100">
                                                        <img src={u.avatar || '/default_avatar.png'} alt="" className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-secondary">{u.name}</p>
                                                        <p className="text-xs text-gray-400 truncate max-w-[150px]">{u.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-sm ${
                                                    u.role === 'admin' ? 'bg-purple-100 text-purple-600' :
                                                    u.role === 'seller' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                                                }`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                                                    <CheckCircle size={14} /> Active
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button 
                                                        onClick={async () => {
                                                            if(window.confirm('Are you sure you want to delete this user?')) {
                                                                try {
                                                                    await api.delete(`/admin/users/${u._id}`);
                                                                    setUsers(users.filter(item => item._id !== u._id));
                                                                    toast.success('User deleted');
                                                                } catch (err) { toast.error('Action failed'); }
                                                            }
                                                        }}
                                                        className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-md transition-all"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                    <button className="p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-400">
                                                        <MoreHorizontal size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Platform Activity */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-xl font-black text-secondary mb-6">Recent Activity</h3>
                            <div className="space-y-6">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="flex gap-4 relative">
                                        {i !== 4 && <div className="absolute left-[15px] top-8 bottom-[-24px] w-[2px] bg-gray-50"></div>}
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 relative z-10">
                                            <ArrowUpRight size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-secondary">New order placed by <span className="text-primary">Rahul Sharma</span></p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">2 mins ago</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-secondary text-white rounded-lg p-8 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h4 className="text-xl font-black mb-2">Need Help?</h4>
                                <p className="text-sm opacity-60 mb-6 font-medium">Platform-wide support for administrators and automated insights.</p>
                                <button className="w-full py-3 bg-white text-secondary font-black text-xs uppercase tracking-widest rounded-lg hover:bg-primary hover:text-white transition-all">
                                    Admin Support
                                </button>
                            </div>
                            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                                <Shield size={160} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
