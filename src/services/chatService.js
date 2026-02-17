/**
 * Chat Service - Mock AI Assistant
 * Provides mock AI responses for medical-related queries
 */

// Mock AI response database
const aiResponses = {
    greetings: {
        patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
        responses: [
            "Hello! I'm Medi AI, your virtual medical assistant. How can I help you today?",
            "Hi there! I'm here to assist you with any health-related questions. What would you like to know?",
            "Welcome! I'm Medi AI, ready to help you with medical information. What can I assist you with?"
        ]
    },
    symptoms: {
        patterns: ['headache', 'fever', 'cough', 'cold', 'flu', 'stomach pain', 'nausea', 'fatigue', 'dizziness'],
        responses: [
            "I'm not a doctor, but I can share some general information. For persistent symptoms, please consult a healthcare professional.",
            "These symptoms could have various causes. It's important to get proper medical evaluation. Would you like tips on when to see a doctor?",
            "I understand you're not feeling well. Remember, this is general information only. For proper diagnosis, please consult a medical professional."
        ]
    },
    medication: {
        patterns: ['medicine', 'medication', 'drug', 'pill', 'tablet', 'dosage', 'prescription'],
        responses: [
            "I cannot provide specific medical advice or prescribe medication. Please consult your doctor or pharmacist for medication-related questions.",
            "For medication inquiries, it's best to consult with your healthcare provider who knows your medical history.",
            "I strongly recommend speaking with a qualified healthcare professional about any medication questions. They can provide personalized advice."
        ]
    },
    firstAid: {
        patterns: ['first aid', 'emergency', 'burn', 'cut', 'fracture', 'bleeding', 'choking'],
        responses: [
            "For emergencies, please call your local emergency number immediately. I can provide general first aid information while you wait for help.",
            "In case of serious injury or emergency, seek immediate medical attention. For minor issues, I can offer general guidance.",
            "Please note: For any medical emergency, call emergency services right away. I can provide basic first aid tips in the meantime."
        ]
    },
    general: {
        patterns: ['how are you', 'what can you do', 'help', 'info', 'information'],
        responses: [
            "I'm Medi AI, your virtual medical assistant. I can help with general health information, symptoms awareness, and first aid guidance. Remember, I'm not a substitute for professional medical care.",
            "I can provide general health information and answer common medical questions. However, always consult a healthcare professional for proper diagnosis and treatment.",
            "As your medical assistant, I can help with health information, symptom awareness, and general medical guidance. What would you like to know?"
        ]
    },
    diet: {
        patterns: ['diet', 'nutrition', 'food', 'eat', 'healthy', 'weight', 'vitamin'],
        responses: [
            "A balanced diet is key to good health. I can share general nutritional guidelines, but for personalized diet advice, consult a nutritionist.",
            "General health tips: eat plenty of fruits, vegetables, whole grains, and stay hydrated. For specific dietary needs, please consult a professional.",
            "Nutrition plays a vital role in health. For personalized diet recommendations, I'd recommend speaking with a registered dietitian."
        ]
    },
    exercise: {
        patterns: ['exercise', 'workout', 'fitness', 'running', 'yoga', 'gym', 'physical activity'],
        responses: [
            "Regular exercise is great for overall health! Aim for at least 150 minutes of moderate activity per week. Start gradually and listen to your body.",
            "Exercise is excellent for physical and mental health. Remember to warm up before and cool down after. Consult a doctor before starting a new routine.",
            "Physical activity is important, but it's crucial to choose exercises suitable for your fitness level. Always listen to your body and stop if you feel pain."
        ]
    },
    mentalHealth: {
        patterns: ['stress', 'anxiety', 'depression', 'mental', 'sleep', 'insomnia', 'mood'],
        responses: [
            "Mental health is just as important as physical health. If you're struggling, consider talking to a mental health professional.",
            "Taking care of your mental health is crucial. If you're experiencing persistent issues, please seek help from a qualified professional.",
            "Your well-being matters. For mental health concerns, consider reaching out to a therapist or counselor. In crisis situations, call emergency services."
        ]
    }
};

/**
 * Find matching response category
 * @param {string} message - User's message
 * @returns {Object} Matching response category
 */
const findResponseCategory = (message) => {
    const lowerMessage = message.toLowerCase();

    for (const [category, data] of Object.entries(aiResponses)) {
        for (const pattern of data.patterns) {
            if (lowerMessage.includes(pattern)) {
                return data;
            }
        }
    }

    return null;
};

/**
 * Get a random response from array
 * @param {Array} responses - Array of response strings
 * @returns {string} Random response
 */
const getRandomResponse = (responses) => {
    return responses[Math.floor(Math.random() * responses.length)];
};

/**
 * Get AI response to user message
 * @param {string} message - User's message
 * @returns {Promise} Promise with AI response
 */
export const getAIResponse = (message) => {
    return new Promise((resolve) => {
        // Simulate AI processing delay
        setTimeout(() => {
            // Check for empty message
            if (!message || message.trim().length === 0) {
                resolve({
                    success: true,
                    text: "I'm here to help! Please ask me a question about health or medical topics."
                });
                return;
            }

            // Find matching category
            const category = findResponseCategory(message);

            if (category) {
                resolve({
                    success: true,
                    text: getRandomResponse(category.responses),
                    category: 'general'
                });
            } else {
                // Default response for unrecognized queries
                const defaultResponses = [
                    "That's an interesting question. For specific medical advice, please consult a healthcare professional who can properly assess your situation.",
                    "I understand you have a health-related question. For accurate diagnosis and treatment, I recommend speaking with a qualified healthcare provider.",
                    "Your health is important! For personalized medical advice, please consult a doctor who can evaluate your specific situation.",
                    "I'm not able to provide specific medical advice. For any health concerns, please reach out to a healthcare professional who can help you properly."
                ];

                resolve({
                    success: true,
                    text: getRandomResponse(defaultResponses),
                    category: 'general'
                });
            }
        }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
    });
};

/**
 * Get welcome message for new chat
 * @returns {string} Welcome message
 */
export const getWelcomeMessage = () => {
    return {
        success: true,
        text: "Hello! I'm Medi AI, your virtual medical assistant. 🤖\n\nI can help you with:\n• General health information\n• Common symptoms awareness\n• First aid guidance\n• Nutrition and exercise tips\n• Mental health resources\n\nRemember, I'm for informational purposes only. Always consult a healthcare professional for proper medical advice.\n\nHow can I assist you today?",
        isWelcome: true
    };
};

/**
 * Get typing indicator message
 * @returns {string} Typing indicator text
 */
export const getTypingIndicator = () => {
    return "Thinking...";
};
