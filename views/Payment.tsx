import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Transaction } from '../types';

const Payment: React.FC = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [email, setEmail] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (user?.email) {
            setEmail(user.email);
        }
    }, [user]);

    const handleConfirmPurchase = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!email || !transactionId) {
            setError('Please fill in both email and transaction ID.');
            return;
        }

        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            const newTransaction: Transaction = {
                id: `txn_${Date.now()}`,
                userId: user?.id || null,
                email,
                transactionId,
                coursesPurchased: cartItems.map(item => item.name).join(', '),
                totalAmount: cartTotal,
                orderStatus: 'Pending',
                purchaseTimestamp: new Date().toISOString(),
            };

            // Save to localStorage (simulating database)
            const transactions = JSON.parse(localStorage.getItem('learnsphere_transactions') || '[]');
            transactions.push(newTransaction);
            localStorage.setItem('learnsphere_transactions', JSON.stringify(transactions));

            clearCart();
            
            // Dispatch a global event for the flash message
            window.dispatchEvent(new CustomEvent('flashmessage', { detail: 'Purchase successful! Your order is pending confirmation.' }));
            window.location.hash = '#/';
        }, 1500);
    };

    if (cartTotal === 0 && !isProcessing) {
        window.location.hash = '#/cart';
        return null;
    }

    const qrData = `upi://pay?pa=user@bank&pn=LearnSphere&am=${cartTotal}.00&cu=INR&tn=PaymentForCourses`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData)}`;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl font-bold text-center mb-8">Complete Your Payment</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center border-r-0 md:border-r pr-8">
                    <h3 className="text-xl font-semibold mb-2">Scan to Pay</h3>
                    <p className="text-gray-600 mb-4">Use any UPI app</p>
                    <img src={qrCodeUrl} alt="Payment QR Code" className="mx-auto rounded-lg" />
                    <p className="mt-4 text-2xl font-bold text-brand-primary">Total Amount: ₹{cartTotal}</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-4">Enter Payment Details</h3>
                    <p className="text-gray-600 mb-6">After paying, enter the transaction ID from your UPI app to confirm your purchase.</p>
                    <form onSubmit={handleConfirmPurchase} className="space-y-4">
                         <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address (for PDF delivery)</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
                            />
                        </div>
                        <div>
                            <label htmlFor="transactionId" className="block text-sm font-medium text-gray-700">Transaction ID</label>
                            <input
                                type="text"
                                id="transactionId"
                                value={transactionId}
                                onChange={(e) => setTransactionId(e.target.value)}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
                                placeholder="e.g., U123456789"
                            />
                        </div>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <div className="flex items-center justify-between pt-4">
                            <a href="#/cart" className="text-gray-600 hover:text-brand-primary font-semibold transition-colors">Back to Cart</a>
                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="bg-brand-secondary text-white px-6 py-2 rounded-full font-bold hover:bg-emerald-500 transition-all disabled:bg-gray-400"
                            >
                                {isProcessing ? 'Processing...' : 'Confirm Purchase'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Payment;