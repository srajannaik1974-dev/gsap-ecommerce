import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, User as UserIcon, Phone, ArrowRight, Store, CheckCircle2, Globe } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'customer'
    });
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await register(formData);
            if (data.user.role === 'seller') {
                navigate('/seller/dashboard');
            } else {
                navigate('/');
            }
        } catch (error) {
            // Error handled by toast
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col lg:flex-row">
            {/* Left Side - Value Proposition */}
            <div className="hidden lg:flex lg:w-2/5 bg-secondary relative overflow-hidden items-center justify-center p-20">
                <div className="absolute top-0 left-0 w-full h-full bg-primary/5 skew-x-12 -translate-x-20"></div>
                
                <div className="relative z-10 w-full">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl mb-12">
                        <span className="text-primary font-black text-3xl">G</span>
                    </div>
                    
                    <h2 className="text-4xl font-black text-white leading-tight mb-12">
                        Build your <span className="text-primary">local legacy</span> with GSAP.
                    </h2>

                    <div className="space-y-10">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary flex-shrink-0">
                                <Store size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-lg mb-1">Local Shop Support</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">Dedicated tools for small business owners and local shop owners.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 flex-shrink-0">
                                <Globe size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-lg mb-1">Global Reach, Local Feel</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">Reach customers across your city with zero logistics headache.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-green-400 flex-shrink-0">
                                <CheckCircle2 size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-lg mb-1">Trusted & Verified</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">100% verified sellers and secure transactions for every order.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-20 bg-gray-50/50">
                <div className="w-full max-w-xl">
                    <div className="text-center lg:text-left mb-10">
                        <h1 className="text-4xl font-black text-secondary tracking-tight mb-3">Join the Marketplace</h1>
                        <p className="text-gray-500 font-medium">Create your professional account in seconds</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Professional Role Selection */}
                        <div className="bg-white p-1.5 rounded-[20px] shadow-sm border border-gray-100 flex gap-2">
                            <button
                                type="button"
                                onClick={() => setFormData({...formData, role: 'customer'})}
                                className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-2xl text-sm font-black transition-all ${
                                    formData.role === 'customer' 
                                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                    : 'text-gray-400 hover:text-secondary hover:bg-gray-50'
                                }`}
                            >
                                <UserIcon size={18} /> Customer
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({...formData, role: 'seller'})}
                                className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-2xl text-sm font-black transition-all ${
                                    formData.role === 'seller' 
                                    ? 'bg-secondary text-white shadow-lg shadow-secondary/20' 
                                    : 'text-gray-400 hover:text-secondary hover:bg-gray-50'
                                }`}
                            >
                                <Store size={18} /> Seller
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black text-secondary uppercase tracking-widest mb-3">Full Name</label>
                                <div className="relative group">
                                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
                                    <input 
                                        name="name"
                                        type="text" 
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="input-premium pl-12"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-black text-secondary uppercase tracking-widest mb-3">Contact Number</label>
                                <div className="relative group">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
                                    <input 
                                        name="phone"
                                        type="tel" 
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="input-premium pl-12"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-secondary uppercase tracking-widest mb-3">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input 
                                    name="email"
                                    type="email" 
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="input-premium pl-12"
                                    placeholder="name@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-secondary uppercase tracking-widest mb-3">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input 
                                    name="password"
                                    type="password" 
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="input-premium pl-12"
                                    placeholder="Minimum 8 characters"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button 
                                type="submit"
                                className={`w-full py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95 group ${
                                    formData.role === 'seller' 
                                    ? 'bg-secondary text-white shadow-secondary/20 hover:shadow-secondary/40' 
                                    : 'bg-primary text-white shadow-primary/20 hover:shadow-primary/40'
                                }`}
                            >
                                Start Your Journey 
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-sm font-bold text-gray-400">
                            Already have a professional account? <Link to="/login" className="text-primary hover:underline ml-1">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
