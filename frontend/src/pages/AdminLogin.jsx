import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/login", { email, password });
      if (response.data.role !== "admin") {
        setMessage("You are not authorized as admin.");
        setLoading(false);
        return;
      }
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", "admin");
      navigate("/admin");
    } catch (error) {
      setMessage(error.response?.data?.message || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <form
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-slate-200"
        onSubmit={handleLogin}
      >
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center text-2xl border border-slate-200">
            🛡️
          </div>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2 text-center tracking-tight">
          Admin Portal
        </h1>
        <p className="text-center text-slate-500 mb-8">Sign in to the dashboard</p>
        <div className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Admin Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-xl shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            {loading ? "Authenticating..." : "Admin Login"}
          </button>
        </div>
        {message && (
          <div className="mt-6 p-3 rounded-lg text-sm text-center font-medium bg-red-50 text-red-700 border border-red-200">
            {message}
          </div>
        )}
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <Link to="/home" className="font-medium text-slate-500 hover:text-slate-800 text-sm transition-colors">
            &larr; Back to Public Site
          </Link>
        </div>
      </form>
    </div>
  );
}
export default AdminLogin;
