import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post("http://localhost:5000/api/register", form);
      setMessage(response.data.message);
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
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
              Start your journey.
            </h2>
            <p className="text-slate-300 text-lg max-w-md leading-relaxed mb-8">
              Join thousands of users making smarter healthcare financial decisions with our AI-powered platform.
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
          <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-10 rounded-[2rem] shadow-sm border border-slate-100">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-2 tracking-tight text-center">
              Create Account
            </h1>
            <p className="text-center text-slate-500 mb-8 font-medium">Join InsureSmart today</p>
            <div className="space-y-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all font-medium placeholder:text-slate-400"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all font-medium placeholder:text-slate-400"
                />
              </div>
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all font-medium placeholder:text-slate-400"
                />
              </div>
              <div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all font-medium placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </div>
            {message && (
              <div className={`mt-6 p-4 rounded-2xl text-sm text-center font-semibold ${message.includes("successful") ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                {message}
              </div>
            )}
          </form>
          <div className="mt-8 text-center">
            <p className="text-slate-500 font-medium">
              Already have an account?{" "}
              <Link to="/login" className="font-bold text-purple-600 hover:text-purple-700 transition-colors">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Register;
