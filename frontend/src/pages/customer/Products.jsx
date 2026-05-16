import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../utils/api';
import ProductCard from '../../components/customer/ProductCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const Products = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || '';

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('');
    const [search, setSearch] = useState(initialSearch);
    const [maxPrice, setMaxPrice] = useState(10000);

    const categories = ['Fashion', 'Electronics', 'Home Decor', 'Beauty', 'Kitchen', 'Footwear'];

    // Update search state when URL changes
    useEffect(() => {
        setSearch(initialSearch);
    }, [initialSearch]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const { data } = await api.get(`/products?category=${category}&search=${search}&maxPrice=${maxPrice}`);
                setProducts(data.data);
            } catch (error) {
                console.error("Error fetching products");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [category, search, maxPrice]);

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header / Filter Bar */}
            <div className="bg-white border-b border-gray-100 sticky top-20 z-40 py-4">
                <div className="container mx-auto px-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <h1 className="text-xl font-black text-secondary">Discover Products</h1>
                    
                    <div className="flex flex-1 max-w-2xl w-full gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                            <input 
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-transparent rounded-md focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all text-sm"
                            />
                        </div>
                        <button className="bg-white border border-gray-100 p-2 rounded-md text-gray-500 hover:text-primary hover:border-primary/20 transition-all">
                            <SlidersHorizontal size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-8 flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="lg:w-64 flex-shrink-0">
                    <div className="bg-white p-6 rounded-lg border border-gray-100 sticky top-40 shadow-sm">
                        <h3 className="font-black text-secondary mb-6 flex items-center gap-2">
                            <Filter size={18} className="text-primary" />
                            Categories
                        </h3>
                        <div className="space-y-2">
                            <button 
                                onClick={() => setCategory('')}
                                className={`w-full text-left px-4 py-2.5 rounded-md text-sm font-bold transition-all ${category === '' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                All Products
                            </button>
                            {categories.map((cat) => (
                                <button 
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={`w-full text-left px-4 py-2.5 rounded-md text-sm font-bold transition-all ${category === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="mt-10 pt-10 border-t border-gray-100">
                            <h3 className="font-black text-secondary mb-4 flex items-center justify-between">
                                Price Range
                                <span className="text-primary text-xs">Under ₹{maxPrice}</span>
                            </h3>
                            <div className="space-y-4">
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="10000" 
                                    step="100"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(e.target.value)}
                                    className="w-full accent-primary cursor-pointer" 
                                />
                                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    <span>₹0</span>
                                    <span>₹10,000+</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="bg-white rounded-lg h-96 animate-pulse border border-gray-100"></div>
                            ))}
                        </div>
                    ) : products.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-lg p-20 text-center border border-gray-100 shadow-sm">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search size={40} className="text-gray-300" />
                            </div>
                            <h2 className="text-2xl font-black text-secondary mb-2">No products found</h2>
                            <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                            <button 
                                onClick={() => {setCategory(''); setSearch(''); setMaxPrice(10000);}}
                                className="mt-8 text-primary font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
