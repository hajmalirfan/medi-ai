import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated } from './services/authService';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import SignatureAnalysis from './pages/SignatureAnalysis';
import QuestionBuilder from './pages/QuestionBuilder';
import Booklist from './pages/Booklist';

/**
 * Protected Route Component
 * Redirects to login if user is not authenticated
 * @param {React.Component} children - Child component to render
 */
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

/**
 * Public Route Component
 * Redirects to dashboard if user is already authenticated
 * @param {React.Component} children - Child component to render
 */
const PublicRoute = ({ children }) => {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

/**
 * Main App Component
 * Sets up routing and protected routes
 */
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes - Login */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          {/* Protected Routes - Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Chat */}
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Signature Analysis */}
          <Route
            path="/signature"
            element={
              <ProtectedRoute>
                <SignatureAnalysis />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Question Builder */}
          <Route
            path="/question-builder"
            element={
              <ProtectedRoute>
                <QuestionBuilder />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Booklist */}
          <Route
            path="/booklist"
            element={
              <ProtectedRoute>
                <Booklist />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          {/* Catch all - redirect to login */}
          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
