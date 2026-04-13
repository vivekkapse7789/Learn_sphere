
import React from 'react';
import { useCart } from '../context/CartContext';
import SectionTitle from '../components/SectionTitle';

const Cart: React.FC = () => {
    const { cartItems, removeFromCart, cartTotal, cartCount } = useCart();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <SectionTitle>Your Shopping Cart</SectionTitle>
            {cartCount === 0 ? (
                <div className="text-center">
                    <p className="text-xl text-gray-600">Your cart is empty.</p>
                    <a href="#/" className="mt-4 inline-block bg-brand-primary text-white px-8 py-3 rounded-full font-bold hover:bg-brand-dark transition-all">
                        Continue Shopping
                    </a>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex items-center justify-between border-b py-4 last:border-b-0">
                                <div className="flex items-center space-x-4">
                                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md"/>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                                        <p className="text-gray-500">Quantity: {item.quantity}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <span className="text-lg font-bold text-gray-800">₹{item.price * item.quantity}</span>
                                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md h-fit">
                        <h3 className="text-xl font-bold border-b pb-4 mb-4">Order Summary</h3>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-semibold">₹{cartTotal}</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
                            <span>Total</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <a href="#/payment" className="mt-6 w-full text-center block bg-brand-secondary text-white py-3 rounded-full font-bold hover:bg-emerald-500 transition-all">
                            Proceed to Payment
                        </a>
                        <a href="#/" className="mt-4 w-full text-center block bg-gray-200 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-300 transition-all">
                            Continue Shopping
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
