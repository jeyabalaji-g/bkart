import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Supports both:
    // <ProtectedRoute><Patient /></ProtectedRoute>
    // and nested routes using <Outlet />
    return children ? children : <Outlet />;
};

export default ProtectedRoute;