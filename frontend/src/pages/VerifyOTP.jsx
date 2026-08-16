import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, Link } from "react-router-dom";
function VerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const verifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/verify-otp", { email, otp });
      setMessage(response.data.message);
      navigate("/reset-password", { state: { email } });
    } catch (error) {
      setMessage(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <form
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-slate-200"
        onSubmit={verifyOTP}
      >
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2 text-center tracking-tight">
          Verify OTP
        </h1>
        <p className="text-center text-slate-500 mb-8">
          OTP sent to <span className="font-medium text-slate-700">{email}</span>
        </p>
        <div className="space-y-4">
          <div>
            <input
              type="text"
              maxLength="6"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all text-center tracking-widest font-mono text-lg"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            {loading ? "Verifying..." : "Verify OTP"}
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
export default VerifyOTP;
