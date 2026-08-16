import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const sendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/forgot-password", { email });
      setMessage(response.data.message);
      navigate("/verify-otp", { state: { email } });
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to send OTP");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <form
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-slate-200"
        onSubmit={sendOTP}
      >
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2 text-center tracking-tight">
          Forgot Password
        </h1>
        <p className="text-center text-slate-500 mb-8">Enter your registered email to receive an OTP.</p>
        <div className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </div>
        {message && (
          <div className="mt-6 p-3 rounded-lg text-sm text-center font-medium bg-red-50 text-red-700 border border-red-200">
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
export default ForgotPassword;
