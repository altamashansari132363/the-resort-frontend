
import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ requiredRole }) => {
    const { user } = useContext(AuthContext);

    if (!localStorage.getItem('token')) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user && user.role !== requiredRole) {
        return <Navigate to="/" replace />; // Or unauthorized page
    }

    return <Outlet />;
};

export default PrivateRoute;
