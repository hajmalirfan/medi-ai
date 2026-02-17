import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

/**
 * QuestionBuilder Page Component
 * AI-powered question generator for study topics
 */
const QuestionBuilder = () => {
    const navigate = useNavigate();
    const [topic, setTopic] = useState('');
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    /**
     * Handle back button click - navigate to dashboard
     */
    const handleBack = () => {
        navigate('/dashboard');
    };

    /**
     * Generate questions based on topic input
     * Uses mock data for demonstration
     */
    const handleGenerateQuestions = async () => {
        if (!topic.trim()) {
            setError('Please enter a topic name');
            return;
        }

        setError('');
        setLoading(true);
        setQuestions([]);

        // Simulate AI generation with mock questions
        // In production, this would call an API
        setTimeout(() => {
            const mockQuestions = generateMockQuestions(topic);
            setQuestions(mockQuestions);
            setLoading(false);
        }, 1500);
    };

    /**
     * Generate mock questions based on topic
     * @param {string} topicName - The topic to generate questions for
     * @returns {Array} Array of question objects
     */
    const generateMockQuestions = (topicName) => {
        const questionTypes = [
            {
                type: 'Multiple Choice',
                questions: [
                    `What is the primary function of ${topicName}?`,
                    `Which of the following is NOT related to ${topicName}?`,
                    `The most common complication of ${topicName} is:`,
                ]
            },
            {
                type: 'True/False',
                questions: [
                    `${topicName} is primarily affected by genetic factors.`,
                    `Early detection improves outcomes for ${topicName}.`,
                ]
            },
            {
                type: 'Short Answer',
                questions: [
                    `Explain the mechanism of action for ${topicName}.`,
                    `List three risk factors associated with ${topicName}.`,
                ]
            },
            {
                type: 'Case Study',
                questions: [
                    `A 45-year-old patient presents with symptoms related to ${topicName}. What diagnostic tests would you recommend and why?`,
                ]
            }
        ];

        const generatedQuestions = [];
        let id = 1;

        questionTypes.forEach((qt) => {
            qt.questions.forEach((q) => {
                generatedQuestions.push({
                    id: id++,
                    type: qt.type,
                    question: q,
                    options: qt.type === 'Multiple Choice'
                        ? [
                            { id: 'a', text: 'Option A - Correct answer placeholder', isCorrect: true },
                            { id: 'b', text: 'Option B', isCorrect: false },
                            { id: 'c', text: 'Option C', isCorrect: false },
                            { id: 'd', text: 'Option D', isCorrect: false },
                        ]
                        : null,
                    answer: qt.type === 'True/False' ? 'True' : null,
                });
            });
        });

        return generatedQuestions;
    };

    return (
        <div className="min-h-screen bg-gradient-pink flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
                {/* Page Header with Back Button */}
                <div className="flex items-center mb-8">
                    <button
                        onClick={handleBack}
                        className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-600 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-all duration-300 shadow-soft mr-4"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span>Back</span>
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">AI Question Builder</h1>
                        <p className="text-gray-500 mt-1">Generate practice questions for any topic</p>
                    </div>
                </div>

                {/* Topic Input Section */}
                <div className="card-soft p-6 mb-6 animate-slide-in">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                        <svg className="w-6 h-6 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Enter Topic
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g., Cardiovascular System, Anatomy, Pharmacology..."
                            className="flex-1 px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors text-gray-700 placeholder-gray-400"
                        />
                        <button
                            onClick={handleGenerateQuestions}
                            disabled={loading}
                            className={`px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold rounded-xl hover:from-pink-600 hover:to-pink-700 transition-all duration-300 shadow-soft flex items-center justify-center space-x-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'
                                }`}
                        >
                            {loading ? (
                                <>
                                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Generating...</span>
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <span>Generate Questions</span>
                                </>
                            )}
                        </button>
                    </div>

                    {error && (
                        <p className="text-red-500 mt-3 text-sm">{error}</p>
                    )}
                </div>

                {/* Generated Questions Section */}
                <div className="card-soft p-6 animate-slide-in delay-100">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                        <svg className="w-6 h-6 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Generated Questions
                        {questions.length > 0 && (
                            <span className="ml-2 text-sm text-gray-400 font-normal">
                                ({questions.length} questions)
                            </span>
                        )}
                    </h2>

                    {questions.length === 0 && !loading ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <p className="text-gray-500">Enter a topic and click "Generate Questions" to get started</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {questions.map((q, index) => (
                                <div
                                    key={q.id}
                                    className="p-5 bg-pink-50 rounded-xl border border-pink-100 hover:shadow-soft transition-shadow"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <span className="text-pink-600 font-semibold text-sm bg-pink-200 px-3 py-1 rounded-full">
                                            {q.type}
                                        </span>
                                        <span className="text-gray-400 text-sm">Q{index + 1}</span>
                                    </div>
                                    <p className="text-gray-800 font-medium text-lg mb-3">{q.question}</p>

                                    {q.options && (
                                        <div className="space-y-2 ml-2">
                                            {q.options.map((option) => (
                                                <div
                                                    key={option.id}
                                                    className="flex items-center space-x-3 p-2 bg-white rounded-lg"
                                                >
                                                    <span className="w-6 h-6 bg-pink-200 text-pink-700 rounded-full flex items-center justify-center text-sm font-medium">
                                                        {option.id.toUpperCase()}
                                                    </span>
                                                    <span className="text-gray-600">{option.text}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {q.answer && (
                                        <div className="mt-3 p-2 bg-green-50 rounded-lg">
                                            <span className="text-green-600 font-medium">Answer: </span>
                                            <span className="text-gray-700">{q.answer}</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="py-4 text-center text-gray-400 text-sm">
                <p>© 2026 Medi AI - Your Health Assistant</p>
            </footer>
        </div>
    );
};

export default QuestionBuilder;
