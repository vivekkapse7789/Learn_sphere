
import React, { useState } from 'react';
import { COURSES } from '../constants';
import { useCart } from '../context/CartContext';
import SectionTitle from '../components/SectionTitle';

interface CourseDetailProps {
    courseId: number;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId }) => {
    const course = COURSES.find(c => c.id === courseId);
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        if (!course) return;
        setIsAdding(true);
        addToCart(course);
        setTimeout(() => {
            setIsAdding(false);
            window.location.hash = '#/cart';
        }, 1000);
    };

    if (!course) {
        return (
            <div className="container mx-auto text-center py-16">
                <SectionTitle>Course Not Found</SectionTitle>
                <p className="text-xl text-gray-600">Sorry, we couldn't find the course you were looking for.</p>
                <a href="#/" className="mt-4 inline-block bg-brand-primary text-white px-8 py-3 rounded-full font-bold hover:bg-brand-dark transition-all">
                    Back to Courses
                </a>
            </div>
        );
    }

    return (
        <div>
            <div className="relative w-full h-[40vh] md:h-[50vh] bg-black">
                <img src={course.heroImage || course.image} alt={course.name} className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white text-center px-4">{course.name}</h1>
                </div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-8 rounded-lg shadow-lg -mt-32 relative z-10">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">About this course</h2>
                        <p className="text-gray-600 text-lg leading-relaxed">{course.detailedDescription}</p>
                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between bg-brand-light p-6 rounded-lg">
                            <span className="text-4xl font-bold text-brand-primary mb-4 sm:mb-0">₹{course.price}</span>
                            <button
                                onClick={handleAddToCart}
                                disabled={isAdding}
                                className="w-full sm:w-auto bg-brand-secondary text-white px-10 py-3 rounded-full font-bold text-lg hover:bg-emerald-500 transition-all duration-300 disabled:bg-gray-400"
                            >
                                {isAdding ? 'Adding...' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
