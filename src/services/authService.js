/**
 * Authentication Service - Mock Implementation
 * Handles user registration and login functionality
 */

// Simulated user database in localStorage
const USERS_KEY = 'medi_ai_users';
const CURRENT_USER_KEY = 'medi_ai_current_user';

/**
 * Get all registered users from localStorage
 * @returns {Array} Array of user objects
 */
const getUsers = () => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
};

/**
 * Save users to localStorage
 * @param {Array} users - Array of user objects
 */
const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {boolean} True if password meets requirements
 */
const isValidPassword = (password) => {
    // Minimum 6 characters
    return password && password.length >= 6;
};

/**
 * Register a new user
 * @param {string} name - User's full name
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} Promise with result object
 */
export const register = (name, email, password) => {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            // Validate inputs
            if (!name || !email || !password) {
                reject({ success: false, message: 'All fields are required' });
                return;
            }

            if (!isValidEmail(email)) {
                reject({ success: false, message: 'Please enter a valid email address' });
                return;
            }

            if (!isValidPassword(password)) {
                reject({ success: false, message: 'Password must be at least 6 characters' });
                return;
            }

            // Check if user already exists
            const users = getUsers();
            const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (existingUser) {
                reject({ success: false, message: 'An account with this email already exists' });
                return;
            }

            // Create new user (don't store password in plain text in production!)
            const newUser = {
                id: Date.now().toString(),
                name,
                email: email.toLowerCase(),
                password, // In production, this would be hashed!
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            saveUsers(users);

            // Auto-login after registration
            const { password: _, ...userWithoutPassword } = newUser;
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));

            resolve({
                success: true,
                message: 'Registration successful!',
                user: userWithoutPassword
            });
        }, 800);
    });
};

/**
 * Login an existing user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} Promise with result object
 */
export const login = (email, password) => {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            // Validate inputs
            if (!email || !password) {
                reject({ success: false, message: 'Email and password are required' });
                return;
            }

            if (!isValidEmail(email)) {
                reject({ success: false, message: 'Please enter a valid email address' });
                return;
            }

            // Find user
            const users = getUsers();
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (!user) {
                reject({ success: false, message: 'No account found with this email' });
                return;
            }

            if (user.password !== password) {
                reject({ success: false, message: 'Incorrect password' });
                return;
            }

            // Remove password from user object before storing
            const { password: _, ...userWithoutPassword } = user;
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));

            resolve({
                success: true,
                message: 'Login successful!',
                user: userWithoutPassword
            });
        }, 800);
    });
};

/**
 * Logout current user
 * @returns {void}
 */
export const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
};

/**
 * Get current logged in user
 * @returns {Object|null} User object or null if not logged in
 */
export const getCurrentUser = () => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
};

/**
 * Check if user is authenticated
 * @returns {boolean} True if user is logged in
 */
export const isAuthenticated = () => {
    return getCurrentUser() !== null;
};
