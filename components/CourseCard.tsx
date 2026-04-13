
import React from 'react';
import { Course } from '../types';
import { useInView } from '../hooks/useInView';

interface CourseCardProps {
    course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
    const [ref, isInView] = useInView();
    
    return (
        <div ref={ref} id={`course-${course.id}`} className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${isInView ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <img src={course.image} alt={course.name} className="w-full h-48 object-cover" />
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{course.name}</h3>
                <p className="text-gray-600 mb-4 h-20">{course.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-brand-primary">₹{course.price}</span>
                    <a 
                        href={`#/course/${course.id}`}
                        className="bg-brand-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-dark transition-all duration-300"
                    >
                        View Details
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
