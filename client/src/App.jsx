import { Route, Routes } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import Login from "./pages/auth/login/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import UserDashboard from "./pages/user/Dashboard";
import Register from "./pages/auth/register/Register";
import DashboardLayout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import UsersTable from "./pages/admin/Users";
import UserProfile from "./pages/user/profile/Profile";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute allowedRoles={["admin"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/users" element={<UsersTable />} />

          </Route>
        </Route>
        <Route element={<RoleRoute allowedRoles={["user"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/user" element={<UserDashboard />} />
            <Route path="/profile" element={<UserProfile />} />

          </Route>
        </Route>


      </Route>
    </Routes>
  );
};

export default App;
