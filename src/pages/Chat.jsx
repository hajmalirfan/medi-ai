import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ChatBox from '../components/ChatBox';
import { getAIResponse, getWelcomeMessage } from '../services/chatService';

/**
 * Chat Page Component
 * Main AI chat interface with message history
 */
const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);

    /**
     * Initialize with welcome message or book context on mount
     */
    useEffect(() => {
        // Check for book context from Booklist
        const bookContext = sessionStorage.getItem('bookContext');
        const selectedBook = sessionStorage.getItem('selectedBook');

        if (bookContext && selectedBook) {
            // Clear the stored context after reading
            sessionStorage.removeItem('bookContext');
            sessionStorage.removeItem('selectedBook');

            // Set message with book context
            const book = JSON.parse(selectedBook);
            setMessages([
                {
                    text: `📚 You are now asking questions from "${book.title}". ${bookContext.split(book.title)[1] || ''} Please ask your question!`,
                    isUser: false,
                    timestamp: new Date().toISOString(),
                    isContext: true
                }
            ]);
        } else {
            const welcome = getWelcomeMessage();
            setMessages([
                {
                    text: welcome.text,
                    isUser: false,
                    timestamp: new Date().toISOString()
                }
            ]);
        }
    }, []);

    /**
     * Handle sending a new message
     * @param {string} text - Message text
     */
    const handleSendMessage = async (text) => {
        // Add user message
        const userMessage = {
            text,
            isUser: true,
            timestamp: new Date().toISOString()
        };
        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        try {
            // Get AI response
            const response = await getAIResponse(text);

            // Add AI message
            const aiMessage = {
                text: response.text,
                isUser: false,
                timestamp: new Date().toISOString()
            };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            // Handle error
            const errorMessage = {
                text: "I'm sorry, something went wrong. Please try again.",
                isUser: false,
                timestamp: new Date().toISOString()
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    /**
     * Clear chat history
     */
    const handleClearChat = () => {
        const welcome = getWelcomeMessage();
        setMessages([
            {
                text: welcome.text,
                isUser: false,
                timestamp: new Date().toISOString()
            }
        ]);
    };

    return (
        <div className="min-h-screen bg-gradient-pink flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
                {/* Page Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Medi AI Chat</h1>
                        <p className="text-gray-500">Your virtual medical assistant</p>
                    </div>
                    <button
                        onClick={handleClearChat}
                        className="btn-secondary flex items-center space-x-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>Clear Chat</span>
                    </button>
                </div>

                {/* Chat Interface */}
                <div className="h-[calc(100vh-220px)] min-h-[500px]">
                    <ChatBox
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        isTyping={isTyping}
                    />
                </div>
            </main>

            {/* Footer */}
            <footer className="py text-gray-400 text-sm">
                <p>© 2026 Medi-4 text-center AI - Your Health Assistant</p>
            </footer>
        </div>
    );
};

export default Chat;
