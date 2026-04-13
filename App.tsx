import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Home from './views/Home';
import Cart from './views/Cart';
import Login from './views/Login';
import Register from './views/Register';
import Admin from './views/Admin';
import Payment from './views/Payment';
import CourseAdvisor from './components/CourseAdvisor';
import CourseDetail from './views/CourseDetail';
import Profile from './views/Profile';

const App: React.FC = () => {
    const [route, setRoute] = useState(window.location.hash);
    const [flashMessage, setFlashMessage] = useState<string | null>(null);

    useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash);
            window.scrollTo(0, 0);
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    useEffect(() => {
        const handleFlashMessage = (event: Event) => {
            const customEvent = event as CustomEvent<string>;
            setFlashMessage(customEvent.detail);
        };

        window.addEventListener('flashmessage', handleFlashMessage);

        return () => {
            window.removeEventListener('flashmessage', handleFlashMessage);
        };
    }, []);

    useEffect(() => {
        if (flashMessage) {
            const timer = setTimeout(() => {
                setFlashMessage(null);
            }, 5000); // Auto-dismiss after 5 seconds
            return () => clearTimeout(timer);
        }
    }, [flashMessage]);

    const renderView = () => {
        if (route.startsWith('#/course/')) {
            const courseId = parseInt(route.split('/')[2], 10);
            return <CourseDetail courseId={courseId} />;
        }

        switch (route) {
            case '#/cart':
                return <Cart />;
            case '#/login':
                return <Login />;
            case '#/register':
                return <Register />;
            case '#/admin':
                return <Admin />;
            case '#/payment':
                return <Payment />;
            case '#/profile':
                return <Profile />;
            case '#/':
            default:
                return <Home />;
        }
    };

    return (
        <AuthProvider>
            <CartProvider>
                <div className="font-sans">
                    {flashMessage && (
                        <div className="fixed top-24 right-4 sm:right-6 lg:right-8 bg-brand-secondary text-white py-3 px-5 rounded-lg shadow-lg z-[1000] animate-fadeInUp flex items-center space-x-4">
                            <span>{flashMessage}</span>
                            <button onClick={() => setFlashMessage(null)} className="text-white hover:text-gray-200 text-xl font-bold leading-none">&times;</button>
                        </div>
                    )}
                    <Header />
                    <main className="pt-20 min-h-screen">
                        {renderView()}
                    </main>
                    <CourseAdvisor />
                </div>
            </CartProvider>
        </AuthProvider>
    );
};

export default App;