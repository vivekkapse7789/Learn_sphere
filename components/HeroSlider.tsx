
import React, { useState, useEffect, useCallback } from 'react';
import { HERO_COURSES } from '../constants';

const HeroSlider: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === HERO_COURSES.length - 1 ? 0 : prevIndex + 1));
    }, []);

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const currentCourse = HERO_COURSES[currentIndex];

    return (
        <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
            {HERO_COURSES.map((course, index) => (
                <div
                    key={course.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                    <img src={course.heroImage} alt={course.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                </div>
            ))}
            
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center p-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>{currentCourse.name}</h1>
                <p className="text-lg md:text-xl max-w-2xl mb-8 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>{currentCourse.description}</p>
                <a href={`#course-${currentCourse.id}`} className="bg-brand-secondary text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-emerald-500 transition-transform hover:scale-105 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                    Learn More
                </a>
            </div>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
                {HERO_COURSES.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white'}`}
                    ></button>
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
