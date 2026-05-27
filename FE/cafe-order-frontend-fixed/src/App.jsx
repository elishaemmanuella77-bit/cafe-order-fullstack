import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import AdminDashboard from "./pages/dashboard/AdminDashboard";
import StaffDashboard from "./pages/dashboard/StaffDashboard";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";

import MenuListPage from "./pages/menu/MenuListPage";
import MenuFormPage from "./pages/menu/MenuFormPage";

import CustomerListPage from "./pages/customers/CustomerListPage";
import CustomerFormPage from "./pages/customers/CustomerFormPage";

import OrderListPage from "./pages/orders/OrderListPage";
import OrderFormPage from "./pages/orders/OrderFormPage";

import UserListPage from "./pages/users/UserListPage";
import ForbiddenPage from "./pages/ForbiddenPage";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const getHomeRoute = () => {
    if (!token) return "/login";
    if (role === "ADMIN") return "/admin";
    if (role === "STAFF") return "/staff";
    return "/customer";
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to={getHomeRoute()} replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/staff"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["STAFF"]}>
                <StaffDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/customer"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["CUSTOMER"]}>
                <CustomerDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN", "STAFF", "CUSTOMER"]}>
                <MenuListPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/menu/create"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <MenuFormPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/menu/edit/:id"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <MenuFormPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/customers"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <CustomerListPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/customers/create"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <CustomerFormPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/customers/edit/:id"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <CustomerFormPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN", "STAFF", "CUSTOMER"]}>
                <OrderListPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders/create"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN", "CUSTOMER"]}>
                <OrderFormPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders/edit/:id"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <OrderFormPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <UserListPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/forbidden"
          element={
            <ProtectedRoute>
              <ForbiddenPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={getHomeRoute()} replace />} />
      </Routes>
    </>
  );
}

export default App;
