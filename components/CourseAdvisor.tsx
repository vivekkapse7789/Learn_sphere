
import React, { useState } from 'react';
import { getCourseRecommendation } from '../services/geminiService';
import { COURSES } from '../constants';

const CourseAdvisor: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');

    const handleAsk = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setResponse('');
        const result = await getCourseRecommendation(prompt, COURSES);
        setResponse(result);
        setIsLoading(false);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-brand-secondary text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-500 transition-all transform hover:scale-110 z-50"
                aria-label="Open Course Advisor"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative">
                        <button onClick={() => setIsOpen(false)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Advisor</h2>
                        <p className="text-gray-600 mb-4">Tell me what you want to learn, and I'll suggest a course for you!</p>
                        
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                            rows={3}
                            placeholder="e.g., 'I'm a beginner and want to build websites.'"
                        ></textarea>

                        <button
                            onClick={handleAsk}
                            disabled={isLoading}
                            className="mt-4 w-full bg-brand-primary text-white py-2 px-4 rounded-full font-semibold hover:bg-brand-dark transition disabled:bg-gray-400"
                        >
                            {isLoading ? 'Thinking...' : 'Get Recommendation'}
                        </button>
                        
                        {response && (
                            <div className="mt-6 p-4 bg-brand-light rounded-md">
                                <h3 className="font-bold text-brand-dark mb-2">Recommendation:</h3>
                                <p className="text-gray-700 whitespace-pre-wrap">{response}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default CourseAdvisor;
