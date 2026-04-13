
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { cartCount } = useCart();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <a href="#/" className="text-3xl font-bold text-brand-primary hover:text-brand-dark transition-colors">
                        LearnSphere
                    </a>
                    <nav className="flex items-center space-x-6">
                        <a href="#/" className="text-gray-600 hover:text-brand-primary font-semibold transition-colors">Courses</a>
                        <a href="#/cart" className="relative text-gray-600 hover:text-brand-primary font-semibold transition-colors">
                            Cart
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-3 bg-brand-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </a>
                        {isAuthenticated ? (
                            <>
                                <a href="#/profile" className="text-gray-700 font-semibold hover:text-brand-primary transition-colors">Welcome, {user?.username}!</a>
                                {user?.role === 'admin' && (
                                    <a href="#/admin" className="text-gray-600 hover:text-brand-primary font-semibold transition-colors">Admin</a>
                                )}
                                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-600 transition-all text-sm">Logout</button>
                            </>
                        ) : (
                            <>
                                <a href="#/login" className="text-gray-600 hover:text-brand-primary font-semibold transition-colors">Login</a>
                                <a href="#/register" className="bg-brand-primary text-white px-4 py-2 rounded-full font-semibold hover:bg-brand-dark transition-all text-sm">Register</a>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
