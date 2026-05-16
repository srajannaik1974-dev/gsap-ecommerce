import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Store, Heart, Bell, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSelector } from 'react-redux';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useSelector((state) => state.cart);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/products?search=${searchTerm}`);
        }
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass-nav">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-12 h-12 maroon-gradient rounded-md flex items-center justify-center rotate-6 group-hover:rotate-0 transition-all duration-500 shadow-xl shadow-primary/20">
                            <span className="text-white font-black text-2xl">G</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-black text-secondary tracking-tighter leading-none group-hover:text-primary transition-colors">GSAP</span>
                            <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Get Soon As Possible</span>
                        </div>
                    </Link>

                    {/* Search Bar - Professional & Wider */}
                    <div className="hidden lg:flex flex-1 max-w-2xl mx-12">
                        <form onSubmit={handleSearch} className="relative w-full group">
                            <input 
                                type="text" 
                                placeholder="Search for sellers, products, and more..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-md py-3 px-12 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all duration-300 text-sm"
                            />
                            <Search className="absolute left-4 top-3.5 text-gray-400 w-4.5 h-4.5 group-focus-within:text-primary transition-colors" />
                            <button type="submit" className="absolute right-4 top-3 text-[10px] font-black bg-secondary text-white px-3 py-1 rounded-md hover:bg-primary transition-colors">SEARCH</button>
                        </form>
                    </div>

                    {/* Navigation Actions */}
                    <div className="flex items-center gap-2 md:gap-4">
                        {/* Sell Button - CTA */}
                        <Link 
                            to={user?.role === 'seller' ? "/seller/dashboard" : "/role-select"} 
                            className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-black transition-all duration-300 shadow-lg hover:-translate-y-0.5 active:scale-95 ${
                                user?.role === 'seller' 
                                ? 'maroon-gradient text-white shadow-primary/20' 
                                : 'bg-white text-primary border-2 border-primary/10 hover:border-primary/30 shadow-sm'
                            }`}
                        >
                            <Store size={16} />
                            <span>{user?.role === 'seller' ? 'Seller Dashboard' : 'Become a Seller'}</span>
                        </Link>

                        <div className="h-8 w-[1px] bg-gray-100 mx-2 hidden md:block"></div>

                        {/* Icons Group */}
                        <div className="flex items-center gap-1 md:gap-3">
                            <button className="p-2.5 text-gray-500 hover:bg-gray-50 rounded-md transition-colors relative">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
                            </button>
                            
                            <button className="p-2.5 text-gray-500 hover:bg-gray-50 rounded-md transition-colors">
                                <Heart size={20} />
                            </button>

                            <Link to="/cart" className="relative p-2 text-secondary hover:text-primary transition-colors group">
                                <ShoppingBag className="w-6 h-6" />
                                {cartItems.length > 0 && (
                                    <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white group-hover:scale-110 transition-transform">
                                        {cartItems.length}
                                    </span>
                                )}
                            </Link>

                            <div className="relative group ml-2">
                                <Link 
                                    to={user ? "/profile" : "/login"} 
                                    className="flex items-center gap-2 p-1 pr-3 hover:bg-gray-50 rounded-full transition-all border border-transparent hover:border-gray-100"
                                >
                                    <div className="w-11 h-11 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center border-2 border-white overflow-hidden shadow-sm">
                                        <img 
                                            src={user?.avatar || '/default_avatar.png'} 
                                            alt="User" 
                                            className="w-full h-full object-cover" 
                                            onError={(e) => {
                                                e.target.src = '/default_avatar.png';
                                            }}
                                        />
                                    </div>
                                    <span className="text-xs font-bold text-secondary hidden md:block">
                                        {user ? user.name.split(' ')[0] : 'Sign In'}
                                    </span>
                                </Link>

                                {user && (
                                    <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 scale-95 group-hover:scale-100 origin-top-right">
                                        <div className="bg-white shadow-xl border border-gray-100 rounded-lg p-2 min-w-[200px]">
                                            <div className="px-4 py-3 border-b border-gray-50 mb-1">
                                                <p className="text-sm font-black text-secondary">{user.name}</p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{user.role}</p>
                                            </div>
                                            <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
                                                <User size={16} /> My Profile
                                            </Link>
                                            {user.role === 'admin' && (
                                                <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
                                                    <Shield size={16} className="text-primary" /> Admin Panel
                                                </Link>
                                            )}
                                            <button 
                                                onClick={logout}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-md transition-colors mt-1"
                                            >
                                                <User size={16} className="rotate-180" /> Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
