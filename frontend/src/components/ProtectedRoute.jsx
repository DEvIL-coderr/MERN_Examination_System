import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({
    children,
    allowedRoles
}) {

    const { user, loading } = useAuth();

    if (loading)
        return <h2>Loading...</h2>;

    if (!user)
        return <Navigate to="/" replace />;

    if (!allowedRoles.includes(user.role))
        return <Navigate to="/" replace />;

    return children;
}