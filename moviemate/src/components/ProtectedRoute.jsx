import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user) {
        return <Navigate to="/login" />;
    }

    
    if (adminOnly && user.role !== 'admin' && user.role !== 'super_admin') {
        return <Navigate to="/" />;
    }

    return children;
};

export default ProtectedRoute;