import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, Link } from "react-router-dom";
function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const resetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/reset-password", { email, password, confirmPassword });
      setMessage(response.data.message);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <form
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-slate-200"
        onSubmit={resetPassword}
      >
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2 text-center tracking-tight">
          Reset Password
        </h1>
        <p className="text-center text-slate-500 mb-8">Enter your new password below.</p>
        <div className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </div>
        {message && (
          <div className={`mt-6 p-3 rounded-lg text-sm text-center font-medium ${message.includes("successful") ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {message}
          </div>
        )}
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <Link to="/login" className="font-medium text-purple-600 hover:text-purple-700 text-sm">
            &larr; Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
}
export default ResetPassword;
