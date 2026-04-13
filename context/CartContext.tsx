
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Course } from '../types';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: Course) => void;
    removeFromCart: (itemId: number) => void;
    clearCart: () => void;
    cartCount: number;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    useEffect(() => {
        const storedCart = localStorage.getItem('learnsphere_cart');
        if (storedCart) {
            setCartItems(JSON.parse(storedCart));
        }
    }, []);
    
    useEffect(() => {
        localStorage.setItem('learnsphere_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (item: Course) => {
        setCartItems(prevItems => {
            const exist = prevItems.find(x => x.id === item.id);
            if (exist) {
                return prevItems.map(x =>
                    x.id === item.id ? { ...exist, quantity: exist.quantity + 1 } : x
                );
            }
            return [...prevItems, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId: number) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('learnsphere_cart');
    };
    
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);


    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, cartCount, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
