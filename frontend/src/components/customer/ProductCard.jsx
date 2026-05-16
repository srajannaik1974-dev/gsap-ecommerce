import React from 'react';
import { ShoppingBag, Star, Heart, MapPin, CheckCircle2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault();
        dispatch(addToCart({
            product: product._id,
            name: product.name,
            price: product.price,
            image: product.images[0]?.url,
            stock: product.stock,
            qty: 1
        }));
        toast.success(`${product.name} added to cart!`, {
            style: {
                borderRadius: '15px',
                background: '#1A1A1A',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '14px'
            }
        });
    };

    return (
        <div className="group bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <Link to={`/product/${product._id}`} className="block relative aspect-[4/5] overflow-hidden">
                <img 
                    src={product.images[0]?.url} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=400';
                    }}
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <span className="bg-primary text-white px-2 py-1 rounded-sm text-[10px] font-black shadow-sm">
                        {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
                    </span>
                </div>

                <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-sm flex items-center justify-center text-gray-400 hover:text-primary transition-colors shadow-sm">
                    <Heart size={16} />
                </button>

                {/* Hover Add to Cart - Classic Style */}
                <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button 
                        onClick={handleAddToCart}
                        className="w-full bg-primary text-white py-2.5 rounded-sm font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                        <ShoppingBag size={12} /> Add to Cart
                    </button>
                </div>
            </Link>

            <div className="p-4">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    <MapPin size={10} /> {product.seller?.name || 'Local Seller'}
                    <CheckCircle2 size={10} className="text-blue-500" />
                </div>
                
                <Link to={`/product/${product._id}`}>
                    <h3 className="font-bold text-secondary text-sm mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-secondary">₹{product.price}</span>
                        <span className="text-[10px] text-gray-400 line-through">₹{product.mrp}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Star size={10} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-[10px] font-black text-secondary">4.5</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
