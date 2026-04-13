
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Transaction } from '../types';
import SectionTitle from '../components/SectionTitle';

const Profile: React.FC = () => {
    const { user, isAuthenticated } = useAuth();
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        if (isAuthenticated && user) {
            const allTransactions = JSON.parse(localStorage.getItem('learnsphere_transactions') || '[]');
            const userTransactions = allTransactions.filter((tx: Transaction) => tx.userId === user.id);
            setTransactions(userTransactions.sort((a: Transaction, b: Transaction) => new Date(b.purchaseTimestamp).getTime() - new Date(a.purchaseTimestamp).getTime()));
        }
    }, [isAuthenticated, user]);

    if (!isAuthenticated || !user) {
        return (
            <div className="container mx-auto text-center py-16">
                <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
                <p className="text-gray-600 mt-2">Please <a href="#/login" className="text-brand-primary font-semibold">log in</a> to view your profile.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <SectionTitle>Your Profile</SectionTitle>
            
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mb-12">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Account Details</h3>
                <div className="space-y-3">
                    <div>
                        <span className="font-semibold text-gray-600">Username:</span>
                        <span className="ml-2 text-gray-800">{user.username}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-600">Email:</span>
                        <span className="ml-2 text-gray-800">{user.email}</span>
                    </div>
                     <div>
                        <span className="font-semibold text-gray-600">Role:</span>
                        <span className="ml-2 text-gray-800 capitalize">{user.role}</span>
                    </div>
                </div>
            </div>

            <SectionTitle>Your Order History</SectionTitle>

            <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Transaction ID</th>
                            <th scope="col" className="px-6 py-3">Courses Purchased</th>
                            <th scope="col" className="px-6 py-3">Total Amount</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(tx => (
                            <tr key={tx.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{tx.transactionId}</td>
                                <td className="px-6 py-4 max-w-sm truncate">{tx.coursesPurchased}</td>
                                <td className="px-6 py-4 font-semibold">₹{tx.totalAmount}</td>
                                <td className="px-6 py-4">
                                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                        tx.orderStatus === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {tx.orderStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{new Date(tx.purchaseTimestamp).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {transactions.length === 0 && <p className="text-center py-8 text-gray-500">You have not made any purchases yet.</p>}
            </div>
        </div>
    );
};

export default Profile;
