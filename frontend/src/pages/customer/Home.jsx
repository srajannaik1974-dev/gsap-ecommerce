import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, ShoppingBag, MapPin, Zap, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import ProductCard from '../../components/customer/ProductCard';

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products');
                // Show only first 4 trending products on home
                setProducts(data.data.slice(0, 4));
            } catch (error) {
                console.error("Error fetching products", error);
            }
        };
        fetchProducts();
    }, []);

    const categories = [
        { name: 'Fashion', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=300', items: '12k+' },
        { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=300', items: '5k+' },
        { name: 'Home Decor', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=300', items: '8k+' },
        { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=300', items: '15k+' },
        { name: 'Kitchen', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=300', items: '4k+' },
        { name: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300', items: '7k+' },
    ];

    return (
        <div className="bg-[#F8F9FB]">
            {/* Real Hero Section - Professional Layout */}
            <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-white">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-20 hidden lg:block"></div>
                
                <div className="container mx-auto px-4 md:px-6 z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="lg:w-1/2 text-center lg:text-left"
                        >
                            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black mb-8 animate-pulse">
                                <Zap size={14} /> 
                                SHOP FROM YOUR LOCAL BUSINESSES ONLINE
                            </div>
                            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-secondary leading-[0.85] tracking-tight mb-10">
                                Get Soon, <br />
                                <span className="text-gradient">Stay Ahead.</span>
                            </h1>
                            <p className="text-gray-500 text-lg md:text-xl mb-12 max-w-xl leading-relaxed font-medium">
                                GSAP connects you directly with the best local shops in your city. Experience hyper-local delivery with factory prices.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                                <Link to="/products" className="btn-premium-primary w-full sm:w-auto text-lg group">
                                    Start Shopping
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                            
                            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 border-t border-gray-100 pt-8">
                                <div>
                                    <p className="text-2xl font-black text-secondary">5k+</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Sellers</p>
                                </div>
                                <div className="w-[1px] h-10 bg-gray-100"></div>
                                <div>
                                    <p className="text-2xl font-black text-secondary">1M+</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Products</p>
                                </div>
                                <div className="w-[1px] h-10 bg-gray-100"></div>
                                <div>
                                    <p className="text-2xl font-black text-secondary">4.9/5</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">App Rating</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative animate-float-pro">
                                <img 
                                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" 
                                    alt="Shopping" 
                                    className="rounded-lg shadow-xl z-20 relative border-4 border-white"
                                />
                                {/* Floating Badge - Classic Style */}
                                <div className="absolute -left-8 bottom-20 bg-primary p-4 rounded-md z-30 flex items-center gap-4 border border-white/10 shadow-lg">
                                    <div className="w-12 h-12 bg-white/10 rounded-md flex items-center justify-center text-white">
                                        <Award size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-white/60 font-black uppercase tracking-widest">Verified Sellers</p>
                                        <p className="text-sm font-black text-white">100% Authentic</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Categories - Professional Bubble Style */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                        <div>
                            <h2 className="text-4xl font-black text-secondary tracking-tight">Shop by Category</h2>
                            <p className="text-gray-500 font-medium mt-2">Explore the best of local collections</p>
                        </div>
                        <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                            View All Categories <ArrowRight size={18} />
                        </button>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {categories.map((cat, idx) => (
                            <div key={idx} className="premium-card p-6 flex flex-col items-center text-center cursor-pointer group">
                                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-gray-50 group-hover:border-primary/20 transition-all shadow-inner">
                                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h3 className="text-sm font-black text-secondary group-hover:text-primary transition-colors">{cat.name}</h3>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{cat.items} Products</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Feed - Modern Grid */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="h-[2px] flex-1 bg-gray-100"></div>
                        <h2 className="text-3xl font-black text-secondary tracking-tight px-6 uppercase">Trending Now</h2>
                        <div className="h-[2px] flex-1 bg-gray-100"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter / CTA - Classic Style */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="relative bg-secondary rounded-xl p-8 md:p-16 overflow-hidden text-center">
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Join the Local Revolution</h2>
                            <p className="text-white/50 text-lg mb-10">Get early access to exclusive deals from your favorite city shops.</p>
                            
                            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/5 rounded-lg border border-white/10">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email"
                                    className="flex-1 bg-transparent border-none text-white px-6 py-4 outline-none placeholder:text-gray-500 font-medium"
                                />
                                <button className="bg-white text-secondary px-8 py-4 rounded-md font-black hover:bg-primary hover:text-white transition-all">
                                    Subscribe Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
