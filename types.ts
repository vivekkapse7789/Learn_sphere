
export interface Course {
    id: number;
    name: string;
    description: string;
    detailedDescription: string;
    price: number;
    image: string;
    heroImage?: string;
}

export interface CartItem extends Course {
    quantity: number;
}

export interface User {
    id: number;
    username: string;
    email: string;
    role: 'user' | 'admin';
}

export interface Transaction {
    id: string;
    userId: number | null;
    email: string;
    transactionId: string;
    coursesPurchased: string;
    totalAmount: number;
    orderStatus: 'Pending' | 'Confirmed';
    purchaseTimestamp: string;
}
