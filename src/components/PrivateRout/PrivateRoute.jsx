import React, { use } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext)
    if (loading) {
        return <p>loading</p>
    }
    const location = useLocation()
    if (user) {
        return children
    }
    return <Navigate state={location?.pathname} to="/login"></Navigate >
};

export default PrivateRoute;