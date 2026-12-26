import { useEffect, useState } from "react";
import API from "../../services/Api";
import Logout from "../auth/Logout.jsx";

function AgentDashboard() {
  const [dashboard, setDashboard] = useState({
    totalTickets: 0,
    pendingTickets: 0,
    inProgressTickets: 0,
    resolvedTickets: 0,
    closedTickets: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/report/agent-dashboard");
        setDashboard(response.data.dashboard);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 m-3">
      <div className="flex justify-between">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Welcome to Employee Dashboard
        </h1>
        <Logout />
      </div>

      {/* Main Content */}
      <main className="p-6">
        <p className="mb-6 text-gray-600">
          Manage and resolve employee support tickets.
        </p>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">Total Tickets</h3>
            <p className="mt-3 text-3xl font-bold text-blue-600">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">Pending Tickets</h3>
            <p className="mt-3 text-3xl font-bold text-yellow-600">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">In Progress</h3>
            <p className="mt-3 text-3xl font-bold text-purple-600">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">Resolved Tickets</h3>
            <p className="mt-3 text-3xl font-bold text-green-600">0</p>
          </div>
        </div>

        {/* Ticket Section */}
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-bold text-gray-800">
            My Assigned Tickets
          </h3>

          <p className="text-gray-500">
            Your assigned tickets will appear here.
          </p>
        </div>
      </main>
    </div>
  );
}

export default AgentDashboard;
