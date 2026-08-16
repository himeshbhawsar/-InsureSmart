import { useEffect, useState } from "react";
import axios from "axios";
function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPredictions: 0,
    totalLogins: 0
  });
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const getConfig = () => {
    return {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    };
  };
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const config = getConfig();
        const [
          statsResponse,
          usersResponse,
          logsResponse,
          predictionsResponse
        ] = await Promise.all([
          axios.get("http://localhost:5000/api/admin/stats", config),
          axios.get("http://localhost:5000/api/admin/users", config),
          axios.get("http://localhost:5000/api/admin/login-logs", config),
          axios.get("http://localhost:5000/api/admin/predictions", config)
        ]);
        setStats(statsResponse.data);
        setUsers(usersResponse.data);
        setLogs(logsResponse.data);
        setPredictions(predictionsResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500 font-medium text-lg">Loading Dashboard Data...</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {}
      <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛡️</span>
              <h1 className="text-xl font-bold tracking-tight">Admin Dashboard</h1>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 bg-slate-800 hover:bg-red-600 hover:text-white rounded-lg text-sm font-medium transition-colors border border-slate-700 hover:border-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">👥</div>
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Users</p>
              <h2 className="text-3xl font-black text-slate-800">{stats.totalUsers}</h2>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-2xl">🔮</div>
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Predictions</p>
              <h2 className="text-3xl font-black text-slate-800">{stats.totalPredictions}</h2>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-2xl">🔑</div>
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">User Logins</p>
              <h2 className="text-3xl font-black text-slate-800">{stats.totalLogins}</h2>
            </div>
          </div>
        </section>
        {}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span>👥</span> Registered Users
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Created At</th>
                  <th className="px-6 py-4 font-semibold">Last Login</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{user.name}</td>
                    <td className="px-6 py-4 text-slate-600">{user.email}</td>
                    <td className="px-6 py-4 text-slate-500">{user.createdAt ? new Date(user.createdAt).toLocaleString() : "-"}</td>
                    <td className="px-6 py-4 text-slate-500">{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "Never"}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">No users found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        {}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span>🔮</span> All Predictions
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="px-6 py-4 font-semibold">User Email</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Age</th>
                  <th className="px-6 py-4 font-semibold">Sex</th>
                  <th className="px-6 py-4 font-semibold">BMI</th>
                  <th className="px-6 py-4 font-semibold">Smoker</th>
                  <th className="px-6 py-4 font-semibold">Region</th>
                  <th className="px-6 py-4 font-semibold text-right">Charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {predictions.map((pred) => (
                  <tr key={pred.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{pred.email}</td>
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">{new Date(pred.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4 text-slate-600">{pred.age}</td>
                    <td className="px-6 py-4 text-slate-600 capitalize">{pred.sex}</td>
                    <td className="px-6 py-4 text-slate-600">{pred.bmi}</td>
                    <td className="px-6 py-4 text-slate-600 capitalize">
                      {pred.smoker === 'yes' ? (
                        <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded text-xs font-semibold">Yes</span>
                      ) : (
                        <span className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded text-xs font-semibold">No</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-600 capitalize">{pred.region}</td>
                    <td className="px-6 py-4 text-right font-bold text-purple-700 whitespace-nowrap">₹ {pred.prediction}</td>
                  </tr>
                ))}
                {predictions.length === 0 && (
                  <tr><td colSpan="8" className="px-6 py-8 text-center text-slate-500">No predictions found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        {}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span>🔑</span> Login Activity
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Login Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {logs.map((log, index) => (
                  <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{log.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${log.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-700'}`}>
                        {log.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{new Date(log.loginAt).toLocaleString()}</td>
                  </tr>
                ))}
                {logs.length === 0 && (
                  <tr><td colSpan="3" className="px-6 py-8 text-center text-slate-500">No login logs found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
export default AdminDashboard;
