import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import { isAuthenticated } from '../services/api';

// ProtectedRoute Component
// This wraps protected routes and redirects to login if not authenticated
function ProtectedRoute({ children }) {
  const isAuth = isAuthenticated();
  
  if (!isAuth) {
    // User is not authenticated, redirect to login
    return <Navigate to="/login" replace />;
  }
  
  // User is authenticated, render the child component
  return children;
}

// PublicRoute Component (optional but useful)
// Redirects authenticated users away from login/register pages
function PublicRoute({ children }) {
  const isAuth = isAuthenticated();
  
  if (isAuth) {
    // User is already authenticated, redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }
  
  // User is not authenticated, render the child component
  return children;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Public routes - redirect to dashboard if already logged in */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        <Route 
          path="/register" 
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } 
        />
        
        {/* Protected route - only accessible if authenticated */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;