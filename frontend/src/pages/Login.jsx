import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
function Login() {
  const navigate = useNavigate();
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const saveTokenAndNavigate = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    if (data.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/home");
    }
  };
  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post("http://localhost:5000/api/login", { email, password });
      saveTokenAndNavigate(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  const sendOtpForLogin = async (e) => {
    e.preventDefault();
    if (!email) {
      setMessage("Please enter your email first.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post("http://localhost:5000/api/login-otp-send", { email });
      setMessage(response.data.message);
      setOtpSent(true);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };
  const handleOtpLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post("http://localhost:5000/api/login-otp-verify", { email, otp });
      saveTokenAndNavigate(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "OTP Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex bg-white font-sans">
      {}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=80"
          alt="Healthcare Professional"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-between p-16 h-full text-white w-full">
          <Link to="/" className="w-fit hover:opacity-90 transition-opacity">
            <Logo size={36} textColor="text-white" />
          </Link>
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Welcome back.
            </h2>
            <p className="text-slate-300 text-lg max-w-md leading-relaxed mb-8">
              Log in to continue managing your healthcare financial planning with our AI-powered estimation tools.
            </p>
          </div>
        </div>
      </div>
      {}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 xl:px-24 py-12 relative bg-[#F8FAFC]">
        {}
        <Link to="/" className="lg:hidden absolute top-8 left-8 hover:opacity-90 transition-opacity">
          <Logo size={24} textColor="text-slate-900" />
        </Link>
        <div className="max-w-md w-full mx-auto">
          <div className="bg-white p-8 sm:p-10 rounded-[2rem] shadow-sm border border-slate-100">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-2 tracking-tight text-center">
              Sign In
            </h1>
            <p className="text-center text-slate-500 mb-8 font-medium">Access your account</p>
            <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
              <button
                type="button"
                onClick={() => { setUseOtp(false); setMessage(""); }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${!useOtp ? "bg-white text-purple-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                Password
              </button>
              <button
                type="button"
                onClick={() => { setUseOtp(true); setMessage(""); setOtpSent(false); setOtp(""); }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${useOtp ? "bg-white text-purple-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                OTP Login
              </button>
            </div>
            {!useOtp ? (
              <form onSubmit={handlePasswordLogin} className="space-y-5">
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all font-medium placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all font-medium placeholder:text-slate-400"
                  />
                </div>
                <div className="flex justify-end">
                  <Link to="/forgot-password" className="text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors">
                    Forgot Password?
                  </Link>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? "Logging in..." : "Login to Account"}
                </button>
              </form>
            ) : (
              <form onSubmit={otpSent ? handleOtpLogin : sendOtpForLogin} className="space-y-5">
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={otpSent}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all disabled:opacity-70 font-medium placeholder:text-slate-400"
                  />
                </div>
                {otpSent && (
                  <div>
                    <input
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all tracking-widest text-center font-mono text-lg placeholder:text-slate-400 placeholder:tracking-normal placeholder:font-sans"
                    />
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading
                    ? "Please wait..."
                    : (otpSent ? "Verify & Login" : "Send Login Code")
                  }
                </button>
                {otpSent && (
                  <div className="text-center mt-4">
                    <button
                      type="button"
                      onClick={() => { setOtpSent(false); setOtp(""); setMessage(""); }}
                      className="text-sm font-semibold text-slate-500 hover:text-purple-600 transition-colors"
                    >
                      Use a different email
                    </button>
                  </div>
                )}
              </form>
            )}
            {message && (
              <div className={`mt-6 p-4 rounded-2xl text-sm text-center font-semibold ${message.includes("successful") || message.includes("sent") ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                {message}
              </div>
            )}
          </div>
          <div className="mt-8 text-center">
            <p className="text-slate-500 font-medium">
              Don't have an account?{" "}
              <Link to="/register" className="font-bold text-purple-600 hover:text-purple-700 transition-colors">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
