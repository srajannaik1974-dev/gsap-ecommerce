import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, addToCart } from '../../redux/slices/cartSlice';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const shipping = subtotal > 1000 ? 0 : 50;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    const updateQty = (item, newQty) => {
        if (newQty < 1 || newQty > item.stock) return;
        dispatch(addToCart({ ...item, qty: newQty }));
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
                <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center mb-8">
                    <ShoppingBag size={40} className="text-primary" />
                </div>
                <h2 className="text-3xl font-black text-secondary mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-xs text-center">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/products" className="btn-premium-primary px-10">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-black text-secondary mb-10 flex items-center gap-4">
                    My Shopping Cart
                    <span className="text-[10px] font-black bg-primary text-white px-3 py-1 rounded-sm uppercase tracking-widest">
                        {cartItems.length} Items
                    </span>
                </h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Cart Items */}
                    <div className="flex-1 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.product} className="bg-white p-6 rounded-lg border border-gray-100 flex flex-col md:flex-row items-center gap-6 group hover:shadow-lg transition-all">
                                <div className="w-32 h-32 rounded-md overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                
                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="font-bold text-lg text-secondary mb-1">{item.name}</h3>
                                    <p className="text-sm text-gray-400 font-medium mb-4">Quantity: {item.qty}</p>
                                    
                                    <div className="flex items-center justify-center md:justify-start gap-4">
                                        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                                            <button 
                                                onClick={() => updateQty(item, item.qty - 1)}
                                                className="p-2 hover:bg-gray-100 transition-colors"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="px-4 font-bold text-sm">{item.qty}</span>
                                            <button 
                                                onClick={() => updateQty(item, item.qty + 1)}
                                                className="p-2 hover:bg-gray-100 transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button 
                                            onClick={() => dispatch(removeFromCart(item.product))}
                                            className="text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-2xl font-black text-secondary">₹{item.price * item.qty}</p>
                                    <p className="text-xs font-bold text-gray-400">₹{item.price} each</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:w-96">
                        <div className="bg-white p-8 rounded-lg border border-gray-100 sticky top-32 shadow-xl shadow-primary/5">
                            <h2 className="text-xl font-black text-secondary mb-8">Order Summary</h2>
                            
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-500 font-medium">
                                    <span>Subtotal</span>
                                    <span className="text-secondary">₹{subtotal}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-medium">
                                    <span>Tax (GST 18%)</span>
                                    <span className="text-secondary">₹{tax}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-medium">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? 'text-green-500' : 'text-secondary'}>
                                        {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                    </span>
                                </div>
                                <div className="h-[1px] bg-gray-100 my-4"></div>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-black text-secondary">Total Amount</span>
                                    <span className="text-2xl font-black text-primary">₹{total}</span>
                                </div>
                            </div>

                            <Link to="/checkout" className="btn-premium-primary w-full py-4 text-base group flex items-center justify-center gap-2">
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            
                            <div className="mt-8 flex items-center justify-center gap-4">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 opacity-30 grayscale" alt="PayPal" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-30 grayscale" alt="Visa" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4 opacity-30 grayscale" alt="Mastercard" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
