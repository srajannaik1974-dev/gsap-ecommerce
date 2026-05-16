import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Store, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const RoleSelect = () => {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const handleRoleChange = async (newRole) => {
        try {
            // In a real app, we might update the user role in DB here if it's dynamic
            // For now, we'll just navigate based on their current role or intent
            if (user.role === newRole) {
                navigate(newRole === 'seller' ? '/seller/dashboard' : '/');
            } else {
                // Logic to update role if allowed
                toast.success(`Switching to ${newRole} mode`);
                // Simulate role update
                const updatedUser = { ...user, role: newRole };
                setUser(updatedUser);
                navigate(newRole === 'seller' ? '/seller/dashboard' : '/');
            }
        } catch (error) {
            toast.error("Failed to switch role");
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex items-center justify-center px-4">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-black text-secondary mb-4 tracking-tight">What would you like to do today?</h1>
                    <p className="text-gray-500 text-lg">Choose your mode to continue on GSAP</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Customer Option */}
                    <button 
                        onClick={() => handleRoleChange('customer')}
                        className="group bg-white p-10 rounded-3xl shadow-xl border-2 border-transparent hover:border-primary transition-all text-left relative overflow-hidden"
                    >
                        <div className="absolute -right-8 -bottom-8 text-gray-50 opacity-10 group-hover:opacity-20 transition-opacity">
                            <ShoppingBag size={200} />
                        </div>
                        <div className="bg-maroon-50 text-maroon-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-colors" style={{ backgroundColor: 'rgba(128, 0, 0, 0.05)', color: '#800000' }}>
                            <ShoppingBag className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-black text-secondary mb-3">Shop on GSAP</h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">Discover millions of products from local sellers at the best prices.</p>
                        <div className="flex items-center gap-2 font-bold text-primary">
                            Start Shopping <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </div>
                    </button>

                    {/* Seller Option */}
                    <button 
                        onClick={() => handleRoleChange('seller')}
                        className="group bg-white p-10 rounded-3xl shadow-xl border-2 border-transparent hover:border-primary transition-all text-left relative overflow-hidden"
                    >
                        <div className="absolute -right-8 -bottom-8 text-gray-50 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Store size={200} />
                        </div>
                        <div className="bg-red-50 text-red-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-colors" style={{ backgroundColor: 'rgba(165, 42, 42, 0.05)', color: '#A52A2A' }}>
                            <Store className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-black text-secondary mb-3">Sell on GSAP</h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">Grow your local business by reaching thousands of customers online.</p>
                        <div className="flex items-center gap-2 font-bold text-primary">
                            Go to Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoleSelect;
