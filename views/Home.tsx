
import React from 'react';
import HeroSlider from '../components/HeroSlider';
import CourseCard from '../components/CourseCard';
import SectionTitle from '../components/SectionTitle';
import { COURSES } from '../constants';

const Home: React.FC = () => {
    return (
        <div>
            <HeroSlider />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <SectionTitle>Our Courses</SectionTitle>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {COURSES.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
