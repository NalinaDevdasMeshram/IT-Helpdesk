import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AgentDashboard from "./pages/agent/AgentDashboard.jsx";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard.jsx";
import ProtectedRoute from "./routes/ProtectedRoutes.jsx";

function App() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/" element={<Login />} />

      {/* Admin route */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Route>

      {/* Agent route */}
      <Route element={<ProtectedRoute allowedRoles={["agent"]} />}>
        <Route path="/agent-dashboard" element={<AgentDashboard />} />
      </Route>

      {/* Employee route */}
      <Route element={<ProtectedRoute allowedRoles={["employee"]} />}>
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
      </Route>
      {/* login route */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
