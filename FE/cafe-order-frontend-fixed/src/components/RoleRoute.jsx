import { Navigate } from "react-router-dom";

function RoleRoute({ allowedRoles, children }) {
  const role = localStorage.getItem("role");

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
}

export default RoleRoute;
