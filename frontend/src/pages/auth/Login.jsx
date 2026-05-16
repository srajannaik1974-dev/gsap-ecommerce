import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, ArrowRight, Zap, ShieldCheck } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await login(email, password);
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
            {/* Left Side - Visual Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-secondary relative overflow-hidden items-center justify-center p-20">
                <div className="absolute top-0 right-0 w-full h-full bg-primary/5 -skew-x-12 translate-x-20"></div>
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]"></div>
                
                <div className="relative z-10 max-w-md">
                    <div className="w-16 h-16 bg-primary rounded-md flex items-center justify-center shadow-2xl mb-10 rotate-3">
                        <span className="text-white font-black text-3xl">G</span>
                    </div>
                    <h2 className="text-5xl font-black text-white leading-tight mb-8">
                        The Future of <span className="text-primary underline decoration-white/20 underline-offset-8">Local Shopping</span> is Here.
                    </h2>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary mt-1">
                                <Zap size={14} />
                            </div>
                            <p className="text-gray-400 font-medium">Hyper-local delivery from your favorite neighborhood shops.</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary mt-1">
                                <ShieldCheck size={14} />
                            </div>
                            <p className="text-gray-400 font-medium">Verified products and 100% secure payment transactions.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Professional Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-20 bg-gray-50/50">
                <div className="w-full max-w-md">
                    <div className="text-center lg:text-left mb-12">
                        <h1 className="text-4xl font-black text-secondary tracking-tight mb-3">Sign In</h1>
                        <p className="text-gray-500 font-medium">Access your account and resume shopping</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-black text-secondary uppercase tracking-widest mb-3">Work Email</label>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                    <Mail size={18} />
                                </div>
                                <input 
                                    type="email" 
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-premium pl-12"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <label className="block text-xs font-black text-secondary uppercase tracking-widest">Password</label>
                                <Link to="/forgot-password" virtual="true" className="text-xs font-bold text-primary hover:underline">Forgot?</Link>
                            </div>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                    <Lock size={18} />
                                </div>
                                <input 
                                    type="password" 
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-premium pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 py-2">
                            <input type="checkbox" className="w-4 h-4 rounded-sm text-primary focus:ring-primary border-gray-300" id="remember" />
                            <label htmlFor="remember" className="text-sm font-bold text-gray-500 cursor-pointer">Stay signed in for 30 days</label>
                        </div>

                        <button 
                            type="submit"
                            className="btn-premium-primary w-full py-4 text-base group"
                        >
                            Sign In to Account
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <div className="bg-primary/5 border border-primary/10 rounded-md p-4 mt-6">
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 text-center">Demo Credentials</p>
                            <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-gray-500">
                                <span>Seller: seller@gsap.com</span>
                                <span>Pass: seller123</span>
                                <span>Cust: customer@gsap.com</span>
                                <span>Pass: customer123</span>
                            </div>
                        </div>
                    </form>

                    <div className="mt-12 space-y-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                            <div className="relative flex justify-center text-xs uppercase font-black tracking-widest text-gray-400">
                                <span className="bg-white px-4">New to GSAP?</span>
                            </div>
                        </div>

                        <Link to="/register" className="btn-premium-outline w-full py-4 text-sm font-black">
                            Create Professional Account
                        </Link>
                    </div>

                    <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-12">
                        © 2026 GSAP MARKETPLACE. ALL RIGHTS RESERVED.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
