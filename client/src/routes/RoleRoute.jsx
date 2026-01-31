import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useContext";

const RoleRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking permissions...</p>;
  }

  if (!user || !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
