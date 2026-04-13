
import { Course } from './types';

export const COURSES: Course[] = [
    {
        id: 1,
        name: 'Web Development Fundamentals',
        description: 'Master HTML, CSS, and JavaScript. The foundation of all modern websites.',
        detailedDescription: 'Dive deep into the core technologies of the web. This comprehensive course covers everything from basic HTML structure and CSS styling to advanced JavaScript concepts like asynchronous programming and DOM manipulation. You will build several hands-on projects, including a personal portfolio and a simple interactive web app, to solidify your learning.',
        price: 49,
        image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
        heroImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200'
    },
    {
        id: 2,
        name: 'Graphic Design Principles',
        description: 'Learn the core principles of visual design and create stunning graphics.',
        detailedDescription: 'Unleash your creativity by mastering the fundamental principles of graphic design. This course explores color theory, typography, layout, and composition. You\'ll work with industry-standard tools to create logos, brochures, and social media graphics, building a strong portfolio along the way.',
        price: 39,
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
    },
    {
        id: 3,
        name: 'Python for Data Science',
        description: 'Unlock the power of data with Python, Pandas, and NumPy.',
        detailedDescription: 'Transform raw data into meaningful insights. This course is your gateway to the world of data science using Python. You will learn to manipulate and analyze datasets with Pandas, perform numerical operations with NumPy, and create compelling visualizations with Matplotlib. No prior programming experience required.',
        price: 59,
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
        heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200'
    },
    {
        id: 4,
        name: 'Digital Marketing Mastery',
        description: 'Grow your business with proven strategies in SEO, SEM, and social media.',
        detailedDescription: 'Navigate the digital landscape like a pro. This mastery course covers all facets of digital marketing, including Search Engine Optimization (SEO), Search Engine Marketing (SEM), content marketing, and social media strategy. Learn to create, manage, and optimize campaigns that drive growth and engagement.',
        price: 45,
        image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
    },
    {
        id: 5,
        name: 'Mobile App Development (React Native)',
        description: 'Build beautiful, cross-platform mobile apps with React Native.',
        detailedDescription: 'Build once, deploy everywhere. Learn to create high-performance mobile apps for both iOS and Android using a single JavaScript codebase with React Native. You\'ll cover components, state management, navigation, and how to work with native device features.',
        price: 69,
        image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
    },
    {
        id: 6,
        name: 'Cybersecurity Essentials',
        description: 'Protect systems and data from cyber threats. Learn ethical hacking.',
        detailedDescription: 'Become a digital guardian. This course provides a foundational understanding of cybersecurity concepts, including threat analysis, network security, cryptography, and ethical hacking. You\'ll learn to identify vulnerabilities and implement robust security measures to protect digital assets.',
        price: 55,
        image: 'https://images.unsplash.com/photo-1585189790343-a69917a8a25a?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
        heroImage: 'https://images.unsplash.com/photo-1544890225-2fde0e66ea9c?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200'
    },
    {
        id: 7,
        name: 'Cloud Computing with AWS',
        description: 'Deploy and manage scalable applications on Amazon Web Services.',
        detailedDescription: 'Harness the power of the cloud. This course introduces you to the fundamentals of cloud computing with Amazon Web Services (AWS), the leading cloud platform. Learn about core services like EC2, S3, and RDS, and understand how to design, deploy, and manage scalable and fault-tolerant systems.',
        price: 79,
        image: 'https://images.unsplash.com/photo-1562932832-98e83541b4e6?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
    },
    {
        id: 8,
        name: 'Project Management (PMP Prep)',
        description: 'Lead projects effectively and prepare for the PMP certification.',
        detailedDescription: 'Master the art of project delivery. This course aligns with the Project Management Professional (PMP) certification standards, covering methodologies, frameworks, and best practices. Learn to manage project scope, schedule, budget, and stakeholders to ensure successful outcomes.',
        price: 89,
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400',
    },
];

export const HERO_COURSES = COURSES.filter(c => c.heroImage);
