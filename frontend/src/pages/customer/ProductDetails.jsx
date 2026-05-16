import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../utils/api';
import { ShoppingBag, Star, Heart, MapPin, CheckCircle2, ShieldCheck, Truck, RotateCcw, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import toast from 'react-hot-toast';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [reviewModal, setReviewModal] = useState(false);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const dispatch = useDispatch();

    const fetchProduct = async () => {
        try {
            const { data } = await api.get(`/products/${id}`);
            setProduct(data.data);
        } catch (error) {
            console.error("Error fetching product details");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const submitReview = async () => {
        if (!comment) return toast.error("Please add a comment");
        setSubmitting(true);
        try {
            await api.put('/products/review', { rating, comment, productId: id });
            toast.success("Review submitted! ✨");
            setReviewModal(false);
            setComment('');
            fetchProduct();
        } catch (error) {
            toast.error(error.response?.data?.message || "Review failed");
        } finally {
            setSubmitting(false);
        }
    };

    const handleAddToCart = () => {
        dispatch(addToCart({
            product: product._id,
            name: product.name,
            price: product.price,
            image: product.images[0]?.url,
            stock: product.stock,
            qty
        }));
        toast.success("Added to cart!");
    };

    if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
    if (!product) return <div className="h-screen flex items-center justify-center">Product not found</div>;

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="container mx-auto px-4 pt-12">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left: Images */}
                    <div className="lg:w-1/2 space-y-6">
                        <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
                            <img 
                                src={product.images[0]?.url} 
                                alt={product.name} 
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.map((img, i) => (
                                <div key={i} className="aspect-square rounded-md overflow-hidden border-2 border-gray-100 cursor-pointer hover:border-primary transition-all">
                                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="lg:w-1/2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-primary/5 text-primary px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest">
                                {product.category}
                            </div>
                            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-sm">
                                <Star size={12} className="text-amber-500 fill-amber-500" />
                                <span className="text-xs font-black text-amber-700">4.9 (2.4k reviews)</span>
                            </div>
                        </div>

                        <h1 className="text-4xl lg:text-5xl font-black text-secondary mb-4 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-2 text-gray-400 font-bold mb-8">
                            <MapPin size={16} /> Sold by 
                            <span className="text-secondary font-black hover:text-primary cursor-pointer underline decoration-primary/30 decoration-2 underline-offset-4">
                                {product.seller?.name}
                            </span>
                            <CheckCircle2 size={16} className="text-blue-500" />
                        </div>

                        <div className="flex items-center gap-6 mb-10 bg-gray-50 p-6 rounded-lg border border-gray-100">
                            <div>
                                <p className="text-4xl font-black text-primary">₹{product.price}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-gray-400 line-through font-bold">₹{product.mrp}</span>
                                    <span className="text-emerald-600 font-black text-sm">Save {Math.round(((product.mrp - product.price) / product.mrp) * 100)}%</span>
                                </div>
                            </div>
                            <div className="h-10 w-[1px] bg-gray-200"></div>
                            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                                Free Delivery <br/> over ₹1000
                            </div>
                        </div>

                        <div className="space-y-6 mb-12">
                            <h3 className="font-black text-secondary uppercase text-xs tracking-widest">Product Description</h3>
                            <p className="text-gray-500 leading-relaxed text-lg">
                                {product.description}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <div className="flex items-center border-2 border-gray-100 rounded-md overflow-hidden bg-white">
                                <button 
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="px-6 py-4 hover:bg-gray-50 text-secondary transition-colors"
                                >-</button>
                                <span className="px-6 font-black text-lg">{qty}</span>
                                <button 
                                    onClick={() => setQty(Math.min(product.stock, qty + 1))}
                                    className="px-6 py-4 hover:bg-gray-50 text-secondary transition-colors"
                                >+</button>
                            </div>
                            <button 
                                onClick={handleAddToCart}
                                className="btn-premium-primary flex-1 py-4 text-lg group"
                            >
                                <ShoppingBag className="w-6 h-6" />
                                Add to Shopping Bag
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-2" />
                            </button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-md flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-100">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Secure Payment</p>
                                    <p className="text-[10px] font-bold text-gray-400">100% Protected</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-md flex items-center justify-center flex-shrink-0 shadow-sm shadow-emerald-100">
                                    <Truck size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Fast Delivery</p>
                                    <p className="text-[10px] font-bold text-gray-400">Local Shipping</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-md flex items-center justify-center flex-shrink-0 shadow-sm shadow-purple-100">
                                    <RotateCcw size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Easy Returns</p>
                                    <p className="text-[10px] font-bold text-gray-400">7 Days Return</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-24 pt-24 border-t border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                        <div className="md:w-1/3">
                            <h2 className="text-3xl font-black text-secondary mb-4">Customer Reviews</h2>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="text-5xl font-black text-secondary">4.9</div>
                                <div>
                                    <div className="flex text-amber-400">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                                    </div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Based on 2,400 reviews</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {[5, 4, 3, 2, 1].map(star => (
                                    <div key={star} className="flex items-center gap-3">
                                        <span className="text-xs font-bold text-gray-500 w-4">{star}</span>
                                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-amber-400" style={{ width: star === 5 ? '85%' : star === 4 ? '10%' : '5%' }}></div>
                                        </div>
                                        <span className="text-xs font-bold text-gray-400 w-8">{star === 5 ? '85%' : star === 4 ? '10%' : '5%'}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 space-y-10">
                            {product.reviews && product.reviews.length > 0 ? (
                                product.reviews.map((rev, i) => (
                                    <div key={i} className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100">
                                                    <img src="/default_avatar.png" alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-secondary">{rev.name}</p>
                                                    <div className="flex text-amber-400">
                                                        {[1, 2, 3, 4, 5].map(star => <Star key={star} size={10} fill={star <= rev.rating ? "currentColor" : "none"} />)}
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">2 weeks ago</p>
                                        </div>
                                        <p className="text-gray-500 text-sm leading-relaxed">{rev.comment}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="p-12 bg-gray-50 rounded-lg text-center border-2 border-dashed border-gray-100">
                                    <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">No reviews yet for this product.</p>
                                    <p className="text-xs text-gray-300 mt-2">Be the first to share your experience!</p>
                                </div>
                            )}

                            <button 
                                onClick={() => setReviewModal(true)}
                                className="w-full py-4 bg-white border-2 border-gray-100 rounded-md font-black text-xs uppercase tracking-widest text-secondary hover:border-primary hover:text-primary transition-all"
                            >
                                Write a Review
                            </button>
                        </div>
                    </div>
                </div>

                {/* Review Modal */}
                {reviewModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-secondary/40 backdrop-blur-sm" onClick={() => setReviewModal(false)}></div>
                        <div className="bg-white rounded-lg w-full max-w-md p-8 relative z-10 shadow-2xl animate-in zoom-in-95 duration-300">
                            <h2 className="text-2xl font-black text-secondary mb-2 tracking-tighter">Rate this product</h2>
                            <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-8">Tell us what you think</p>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">Your Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button 
                                                key={star}
                                                onClick={() => setRating(star)}
                                                className={`p-1 transition-all ${rating >= star ? 'text-amber-400' : 'text-gray-200'}`}
                                            >
                                                <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Your Feedback</label>
                                    <textarea 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-md p-4 text-sm font-medium focus:bg-white outline-none focus:ring-4 focus:ring-primary/5 transition-all resize-none"
                                        rows="4"
                                        placeholder="What did you like or dislike?"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                    ></textarea>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button 
                                        onClick={() => setReviewModal(false)}
                                        className="flex-1 py-4 bg-gray-50 text-gray-500 font-black text-xs uppercase tracking-widest rounded-md hover:bg-gray-100 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        onClick={submitReview}
                                        disabled={submitting}
                                        className="flex-1 py-4 bg-secondary text-white font-black text-xs uppercase tracking-widest rounded-md hover:bg-primary transition-colors disabled:opacity-50"
                                    >
                                        {submitting ? 'Submitting...' : 'Post Review'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
