
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Transaction } from '../types';
import SectionTitle from '../components/SectionTitle';

const Admin: React.FC = () => {
    const { user, isAuthenticated } = useAuth();
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const fetchTransactions = () => {
        const storedTransactions = JSON.parse(localStorage.getItem('learnsphere_transactions') || '[]');
        const storedUsers = JSON.parse(localStorage.getItem('learnsphere_users') || '[]');
        
        const transactionsWithUsernames = storedTransactions.map((tx: Transaction) => {
            const user = tx.userId ? storedUsers.find((u: any) => u.id === tx.userId) : null;
            return {...tx, username: user ? user.username : 'Guest'};
        });
        
        setTransactions(transactionsWithUsernames.sort((a:any, b:any) => new Date(b.purchaseTimestamp).getTime() - new Date(a.purchaseTimestamp).getTime()));
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const handleConfirmOrder = (transactionId: string) => {
        const storedTransactions = JSON.parse(localStorage.getItem('learnsphere_transactions') || '[]');
        const updatedTransactions = storedTransactions.map((tx: Transaction) => {
            if (tx.id === transactionId) {
                return { ...tx, orderStatus: 'Confirmed' };
            }
            return tx;
        });
        localStorage.setItem('learnsphere_transactions', JSON.stringify(updatedTransactions));
        fetchTransactions(); // Refresh the view
    };

    if (!isAuthenticated || user?.role !== 'admin') {
        return (
            <div className="container mx-auto text-center py-16">
                <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
                <p className="text-gray-600 mt-2">You do not have permission to view this page.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <SectionTitle>Admin Panel - Transactions</SectionTitle>
            <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Txn ID</th>
                            <th scope="col" className="px-6 py-3">User</th>
                            <th scope="col" className="px-6 py-3">Payer Email</th>
                            <th scope="col" className="px-6 py-3">Courses</th>
                            <th scope="col" className="px-6 py-3">Amount</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Timestamp</th>
                            <th scope="col" className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(tx => (
                            <tr key={tx.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{tx.transactionId}</td>
                                <td className="px-6 py-4">{(tx as any).username}</td>
                                <td className="px-6 py-4">{tx.email}</td>
                                <td className="px-6 py-4 max-w-xs truncate">{tx.coursesPurchased}</td>
                                <td className="px-6 py-4">₹{tx.totalAmount}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                        tx.orderStatus === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {tx.orderStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{new Date(tx.purchaseTimestamp).toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    {tx.orderStatus === 'Pending' && (
                                        <button 
                                            onClick={() => handleConfirmOrder(tx.id)}
                                            className="font-medium text-white bg-brand-secondary hover:bg-emerald-500 px-3 py-1 rounded-full text-xs transition"
                                        >
                                            Confirm
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {transactions.length === 0 && <p className="text-center py-8 text-gray-500">No transactions found.</p>}
            </div>
        </div>
    );
};

export default Admin;
