import { Navigate, Outlet } from 'react-router-dom';

/**
 * ProtectedRoute
 * - If not logged in → redirect to /login
 * - If adminOnly=true and user is not admin → redirect to /dashboard with an alert
 */
const ProtectedRoute = ({ adminOnly = false }) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

    if (!userInfo || !userInfo.token) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && userInfo.role !== 'admin') {
        return <Navigate to="/dashboard" replace state={{ forbidden: true }} />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
