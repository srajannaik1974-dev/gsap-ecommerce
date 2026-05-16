import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { 
    MessageCircle, 
    Star, 
    ArrowLeft, 
    Calendar, 
    User,
    Package,
    ChevronRight,
    Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SellerReviews = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                // Fetch all products for the seller and extract reviews
                const { data } = await api.get('/products/seller/me');
                const allReviews = [];
                
                data.data.forEach(product => {
                    product.reviews.forEach(review => {
                        allReviews.push({
                            ...review,
                            productName: product.name,
                            productId: product._id,
                            productImage: product.images[0]?.url
                        });
                    });
                });

                // Sort by date (mocking date if missing)
                setReviews(allReviews.sort((a, b) => new Date(b.createdAt || Date.now()) - new Date(a.createdAt || Date.now())));
            } catch (error) {
                console.error("Error fetching reviews", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReviews();
    }, []);

    const StarRating = ({ rating }) => (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                    key={star} 
                    size={16} 
                    className={`${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} transition-colors`}
                />
            ))}
        </div>
    );

    if (loading) return (
        <div className="container mx-auto px-4 pt-32 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500 font-bold">Analyzing customer feedback...</p>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">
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
                            <h1 className="text-4xl font-black text-secondary tracking-tighter mb-2">Customer Feedback</h1>
                            <p className="text-gray-400 font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                                <MessageCircle size={14} className="text-primary" />
                                {reviews.length} total reviews received
                            </p>
                        </div>
                    </div>
                </div>

                {reviews.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {reviews.map((review, idx) => (
                            <div key={idx} className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                                <div className="p-8">
                                    <div className="flex flex-col md:flex-row gap-8">
                                        {/* Product Info */}
                                        <div className="md:w-48 flex-shrink-0">
                                            <div 
                                                className="cursor-pointer group/item"
                                                onClick={() => navigate(`/product/${review.productId}`)}
                                            >
                                                <div className="w-full aspect-square bg-gray-50 rounded-md overflow-hidden mb-3 border border-gray-100">
                                                    <img src={review.productImage} alt={review.productName} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500" />
                                                </div>
                                                <p className="text-xs font-black text-secondary truncate group-hover/item:text-primary transition-colors">{review.productName}</p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-widest">Product ID: {review.productId.slice(-6).toUpperCase()}</p>
                                            </div>
                                        </div>

                                        {/* Review Content */}
                                        <div className="flex-1 space-y-6">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center border border-gray-200 overflow-hidden">
                                                        <img 
                                                            src={review.avatar || '/default_avatar.png'} 
                                                            alt="" 
                                                            className="w-full h-full object-cover" 
                                                            onError={(e) => {
                                                                e.target.src = '/default_avatar.png';
                                                            }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-secondary">{review.name}</p>
                                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1 mt-0.5">
                                                            <Calendar size={12} />
                                                            {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'Recent Customer'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="bg-gray-50 px-4 py-2 rounded-md border border-gray-100">
                                                    <StarRating rating={review.rating} />
                                                </div>
                                            </div>

                                            <div className="relative">
                                                <div className="absolute -left-4 top-0 text-4xl text-primary/10 font-serif italic">"</div>
                                                <p className="text-gray-600 font-medium leading-relaxed italic relative z-10 pl-2">
                                                    {review.comment}
                                                </p>
                                            </div>

                                            <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <button className="text-[10px] font-black text-gray-400 hover:text-primary uppercase tracking-widest transition-colors">Helpful (12)</button>
                                                    <button className="text-[10px] font-black text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors">Report</button>
                                                </div>
                                                <button className="flex items-center gap-2 text-primary font-black text-xs hover:underline">
                                                    Reply to Review <ChevronRight size={14} />
                                                </button>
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
                            <MessageCircle size={48} className="text-gray-200" />
                        </div>
                        <h2 className="text-3xl font-black text-secondary mb-4">No reviews yet</h2>
                        <p className="text-gray-400 font-medium max-w-md mx-auto">Customer feedback will appear here once they start rating and commenting on your products.</p>
                        <button 
                            onClick={() => navigate('/seller/dashboard')}
                            className="mt-10 bg-primary/5 text-primary px-8 py-3 rounded-md font-black hover:bg-primary hover:text-white transition-all"
                        >
                            Go to Dashboard
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellerReviews;
