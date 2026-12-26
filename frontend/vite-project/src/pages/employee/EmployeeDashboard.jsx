import { useEffect, useState } from "react";
import API from "../../services/Api";
import Logout from "../auth/Logout";
function EmployeeDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      const response = await API.get("/report/employee-dashboard");

      setDashboard(response.data.dashboard);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <p className="p-6">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Welcome to Employee Dashboard
        </h1>
        <Logout />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardCard title="Total Tickets" count={dashboard.totalTickets} />

        <DashboardCard
          title="Pending Tickets"
          count={dashboard.pendingTickets}
        />

        <DashboardCard
          title="In Progress"
          count={dashboard.inProgressTickets}
        />

        <DashboardCard
          title="Resolved Tickets"
          count={dashboard.resolvedTickets}
        />

        <DashboardCard title="Closed Tickets" count={dashboard.closedTickets} />
      </div>
    </div>
  );
}

function DashboardCard({ title, count }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-gray-500">{title}</h2>
      <p className="mt-3 text-3xl font-bold text-blue-600">{count}</p>
    </div>
  );
}

export default EmployeeDashboard;
