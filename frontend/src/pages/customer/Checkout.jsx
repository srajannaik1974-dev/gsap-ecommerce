import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
    MapPin, 
    CreditCard, 
    ShoppingBag, 
    ChevronRight, 
    CheckCircle2,
    ArrowLeft,
    Truck,
    ShieldCheck
} from 'lucide-react';
import api from '../../utils/api';
import { clearCart } from '../../redux/slices/cartSlice';
import { toast } from 'react-hot-toast';

const Checkout = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [shippingInfo, setShippingInfo] = useState({
        address: '',
        city: '',
        state: '',
        zipCode: '',
        phoneNo: ''
    });
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(false);

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const shippingPrice = subtotal > 1000 ? 0 : 50;
    const taxPrice = Math.round(subtotal * 0.18);
    const totalPrice = subtotal + shippingPrice + taxPrice;

    const handleShippingSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const placeOrder = async () => {
        setLoading(true);
        try {
            const orderData = {
                shippingInfo,
                orderItems: cartItems.map(item => ({
                    name: item.name,
                    price: item.price,
                    quantity: item.qty,
                    image: item.image,
                    product: item.product,
                    seller: item.seller
                })),
                paymentInfo: {
                    id: paymentMethod === 'COD' ? 'COD' : 'RAZOR_MOCK',
                    status: paymentMethod === 'COD' ? 'Pending' : 'Paid',
                    method: paymentMethod
                },
                itemsPrice: subtotal,
                taxPrice,
                shippingPrice,
                totalPrice
            };

            await api.post('/orders/new', orderData);
            dispatch(clearCart());
            toast.success('Order Placed Successfully! 🎉');
            setStep(3);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error placing order');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0 && step !== 3) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="bg-gray-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Checkout Steps Header */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-gray-300'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'}`}>1</div>
                        <span className="font-black text-[10px] uppercase tracking-widest hidden md:block">Shipping</span>
                    </div>
                    <div className="w-12 h-[2px] bg-gray-200"></div>
                    <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-gray-300'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'}`}>2</div>
                        <span className="font-black text-[10px] uppercase tracking-widest hidden md:block">Payment</span>
                    </div>
                    <div className="w-12 h-[2px] bg-gray-200"></div>
                    <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary' : 'text-gray-300'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'}`}>3</div>
                        <span className="font-black text-[10px] uppercase tracking-widest hidden md:block">Success</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {step === 1 && (
                            <div className="bg-white rounded-lg border border-gray-100 p-8 shadow-sm">
                                <h2 className="text-2xl font-black text-secondary mb-8 flex items-center gap-3">
                                    <MapPin className="text-primary" /> Delivery Address
                                </h2>
                                <form onSubmit={handleShippingSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Street Address</label>
                                            <input 
                                                required 
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all" 
                                                placeholder="e.g. 123 Luxury Lane, High Street"
                                                value={shippingInfo.address}
                                                onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">City</label>
                                            <input 
                                                required 
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all" 
                                                placeholder="Bangalore"
                                                value={shippingInfo.city}
                                                onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">State</label>
                                            <input 
                                                required 
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all" 
                                                placeholder="Karnataka"
                                                value={shippingInfo.state}
                                                onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ZIP Code</label>
                                            <input 
                                                required 
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all" 
                                                placeholder="560001"
                                                value={shippingInfo.zipCode}
                                                onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number</label>
                                            <input 
                                                required 
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-md focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all" 
                                                placeholder="+91 XXXXXXXXXX"
                                                value={shippingInfo.phoneNo}
                                                onChange={(e) => setShippingInfo({...shippingInfo, phoneNo: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                    <button 
                                        type="submit"
                                        className="w-full bg-secondary text-white py-5 rounded-md font-black uppercase tracking-widest shadow-xl shadow-secondary/20 hover:bg-primary transition-all flex items-center justify-center gap-2 group"
                                    >
                                        Continue to Payment <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </form>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="bg-white rounded-lg border border-gray-100 p-8 shadow-sm">
                                <button onClick={() => setStep(1)} className="text-gray-400 font-bold text-xs flex items-center gap-2 mb-8 hover:text-primary transition-colors">
                                    <ArrowLeft size={14} /> Back to Shipping
                                </button>
                                <h2 className="text-2xl font-black text-secondary mb-8 flex items-center gap-3">
                                    <CreditCard className="text-primary" /> Select Payment
                                </h2>
                                
                                <div className="space-y-4 mb-10">
                                    <label className={`flex items-center justify-between p-6 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/5' : 'border-gray-50 hover:border-gray-200'}`}>
                                        <div className="flex items-center gap-4">
                                            <input type="radio" className="w-5 h-5 accent-primary" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} />
                                            <div>
                                                <p className="font-black text-secondary">Cash on Delivery</p>
                                                <p className="text-xs text-gray-500 font-medium">Pay when you receive the order</p>
                                            </div>
                                        </div>
                                        <Truck size={24} className={paymentMethod === 'COD' ? 'text-primary' : 'text-gray-300'} />
                                    </label>

                                    <label className={`flex items-center justify-between p-6 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'Razorpay' ? 'border-primary bg-primary/5' : 'border-gray-50 hover:border-gray-200'}`}>
                                        <div className="flex items-center gap-4">
                                            <input type="radio" className="w-5 h-5 accent-primary" name="payment" checked={paymentMethod === 'Razorpay'} onChange={() => setPaymentMethod('Razorpay')} />
                                            <div>
                                                <p className="font-black text-secondary">Online Payment (Razorpay)</p>
                                                <p className="text-xs text-gray-500 font-medium">Secure credit card and UPI payments</p>
                                            </div>
                                        </div>
                                        <ShieldCheck size={24} className={paymentMethod === 'Razorpay' ? 'text-primary' : 'text-gray-300'} />
                                    </label>
                                </div>

                                <button 
                                    onClick={placeOrder}
                                    disabled={loading}
                                    className="w-full bg-primary text-white py-5 rounded-md font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                                >
                                    {loading ? (
                                        <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <>Place Order (₹{totalPrice.toLocaleString()}) <CheckCircle2 size={20} /></>
                                    )}
                                </button>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="bg-white rounded-lg border border-gray-100 p-12 text-center shadow-xl shadow-primary/5">
                                <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                                    <CheckCircle2 size={48} />
                                </div>
                                <h2 className="text-4xl font-black text-secondary mb-4 tracking-tighter">Order Success!</h2>
                                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest mb-10">Your purchase has been confirmed</p>
                                <div className="max-w-sm mx-auto space-y-4 mb-12">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-400 font-medium">Status</span>
                                        <span className="font-black text-emerald-500 bg-emerald-50 px-3 py-1 rounded-sm uppercase text-[10px] tracking-widest">Confirmed</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-400 font-medium">Delivery</span>
                                        <span className="font-black text-secondary uppercase text-[10px] tracking-widest">3-5 Business Days</span>
                                    </div>
                                </div>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <button 
                                        onClick={() => navigate('/profile')}
                                        className="flex-1 py-4 bg-secondary text-white font-black text-xs uppercase tracking-widest rounded-lg hover:bg-primary transition-colors"
                                    >
                                        Track My Order
                                    </button>
                                    <button 
                                        onClick={() => navigate('/products')}
                                        className="flex-1 py-4 bg-gray-50 text-gray-500 font-black text-xs uppercase tracking-widest rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        Continue Shopping
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    {step !== 3 && (
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg border border-gray-100 p-6 sticky top-32 shadow-sm">
                                <h3 className="text-xl font-black text-secondary mb-6 flex items-center gap-2">
                                    <ShoppingBag size={20} className="text-primary" /> Summary
                                </h3>
                                <div className="space-y-4 mb-8">
                                    {cartItems.map((item) => (
                                        <div key={item.product} className="flex gap-4">
                                            <div className="w-12 h-12 bg-gray-50 rounded-md overflow-hidden border border-gray-100">
                                                <img src={item.image} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs font-black text-secondary truncate">{item.name}</p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Qty: {item.qty} × ₹{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-3 pt-6 border-t border-gray-50">
                                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span className="text-secondary">₹{subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                        <span>Tax</span>
                                        <span className="text-secondary">₹{taxPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                        <span>Shipping</span>
                                        <span className={shippingPrice === 0 ? 'text-emerald-500' : 'text-secondary'}>
                                            {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
                                        </span>
                                    </div>
                                    <div className="flex justify-between pt-4 border-t border-gray-50">
                                        <span className="text-base font-black text-secondary">Total</span>
                                        <span className="text-xl font-black text-primary">₹{totalPrice.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Checkout;
